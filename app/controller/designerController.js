import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { connectDB } from "../lib/connection/mongodb";
import Designer from "../model/Designer";

const slugify = (s = "") =>
  String(s).toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const fail = (message, status = 500) =>
  NextResponse.json({ error: message }, { status });

// Body JSON ho ya FormData, dono padh lo
async function readBody(req) {
  const type = req.headers.get("content-type") || "";
  if (type.includes("application/json")) return await req.json();
  const fd = await req.formData();
  return Object.fromEntries(fd.entries());
}

/* ---------- PUBLIC: nav ke liye ---------- */
export async function listPublicDesigners() {
  try {
    await connectDB();
    const designers = await Designer.find({ status: "active" })
      .select("name slug -_id")
      .sort({ name: 1 })
      .lean();
    return NextResponse.json({ designers });
  } catch (err) {
    console.error("listPublicDesigners:", err);
    return NextResponse.json({ designers: [] }, { status: 500 });
  }
}

/* ---------- ADMIN: list + stats ---------- */
export async function listAdminDesigners() {
  try {
    await connectDB();
    const designers = await Designer.find().sort({ createdAt: -1 }).lean();

    // Product model register ho to counts nikalo, warna 0
    const Product = mongoose.models.Product;
    let counts = {};
    let totalProducts = 0;
    let publishedProducts = 0;

    if (Product) {
      const agg = await Product.aggregate([
        {
          $group: {
            _id: "$designer",
            total: { $sum: 1 },
            published: { $sum: { $cond: [{ $eq: ["$status", "published"] }, 1, 0] } },
          },
        },
      ]);
      agg.forEach((a) => {
        counts[String(a._id)] = a;
        totalProducts += a.total;
        publishedProducts += a.published;
      });
    }

    const rows = designers.map((d) => ({
      ...d,
      productsCount: counts[String(d._id)]?.total || 0,
      publishedCount: counts[String(d._id)]?.published || 0,
    }));

    return NextResponse.json({
      designers: rows,
      stats: {
        totalDesigners: designers.length,
        totalProducts,
        publishedProducts,
        draftProducts: totalProducts - publishedProducts,
      },
    });
  } catch (err) {
    console.error("listAdminDesigners:", err);
    return fail("Could not load designers.");
  }
}

/* ---------- ADMIN: create ---------- */
export async function createDesigner(req) {
  try {
    await connectDB();
    const body = await readBody(req);

    const name = String(body.name || "").trim();
    const slug = slugify(body.slug || name);
    const description = String(body.description || "").trim();
    const status = body.status === "inactive" ? "inactive" : "active";

    if (!name) return fail("Enter the designer name.", 400);
    if (!slug) return fail("Enter a URL slug.", 400);

    const exists = await Designer.findOne({ slug }).lean();
    if (exists) return fail(`Slug "${slug}" already exists. Try a different one.`, 409);

    const designer = await Designer.create({ name, slug, description, status });
    return NextResponse.json({ designer }, { status: 201 });
  } catch (err) {
    if (err?.code === 11000) return fail("This slug already exists.", 409);
    console.error("createDesigner:", err);
    return fail("Could not save the designer.");
  }
}

/* ---------- ADMIN: update (status toggle etc.) ---------- */
export async function updateDesigner(req, id) {
  try {
    if (!mongoose.isValidObjectId(id)) return fail("Invalid designer id.", 400);
    await connectDB();
    const body = await readBody(req);

    const update = {};
    if (body.name !== undefined) update.name = String(body.name).trim();
    if (body.description !== undefined) update.description = String(body.description).trim();
    if (body.status !== undefined) {
      if (!["active", "inactive"].includes(body.status)) return fail("Invalid status.", 400);
      update.status = body.status;
    }
    if (body.slug !== undefined) {
      const slug = slugify(body.slug);
      if (!slug) return fail("Enter a URL slug.", 400);
      const clash = await Designer.findOne({ slug, _id: { $ne: id } }).lean();
      if (clash) return fail("This slug already exists.", 409);
      update.slug = slug;
    }

    const designer = await Designer.findByIdAndUpdate(id, update, { new: true }).lean();
    if (!designer) return fail("Designer not found.", 404);
    return NextResponse.json({ designer });
  } catch (err) {
    console.error("updateDesigner:", err);
    return fail("Could not update the designer.");
  }
}

/* ---------- ADMIN: delete ---------- */
export async function deleteDesigner(id) {
  try {
    if (!mongoose.isValidObjectId(id)) return fail("Invalid designer id.", 400);
    await connectDB();
    const deleted = await Designer.findByIdAndDelete(id).lean();
    if (!deleted) return fail("Designer not found.", 404);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("deleteDesigner:", err);
    return fail("Could not delete the designer.");
  }
}