
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import "./edit.css";

const OCCASIONS = [
  "Wedding", "Bridal", "Party", "Festive", "Casual",
  "Formal", "Workwear", "Evening", "Resort / Vacation", "Ethnic",
];

const EMPTY_PRODUCT = {
  title: "",
  category: "",
  colour: "",
  sizes: "",
  sku: "",
  price: "",
  description: "",
  composition: "",
  certifications: "",
  washCare: "",
  dispatchPeriod: "",
  occasions: [],
};

const FIELDS = [
  ["title", "Product Title", "e.g. Stripe midi dress"],
  ["category", "Category", "e.g. Dress"],
  ["colour", "Colour", "e.g. Black"],
  ["sizes", "Sizes", "e.g. XS-XXL"],
  ["sku", "SKU", "e.g. ATBWAN01"],
  ["price", "Price (with GST)", "Enter price"],
  ["dispatchPeriod", "Dispatch Period", "e.g. 15-20 business days"],
  ["composition", "Product Composition", "e.g. Silk satin"],
  ["certifications", "Transparency & Certifications", "Enter details"],
];

export default function DesignerManagePage() {
  const params = useParams();
  const designerId = params.id;

  const [designer, setDesigner] = useState({
    name: "",
    slug: "",
    status: "active",
  });

  const [products, setProducts] = useState([]);
  const [product, setProduct] = useState(EMPTY_PRODUCT);
  const [images, setImages] = useState([]);
  const [excelFile, setExcelFile] = useState(null);
  const [screen, setScreen] = useState("catalog");
  const [editingIndex, setEditingIndex] = useState(null);
  const [notice, setNotice] = useState("");

  const updateProduct = (key, value) => {
    setProduct((prev) => ({ ...prev, [key]: value }));
  };

  const openAddProduct = () => {
    setProduct(EMPTY_PRODUCT);
    setImages([]);
    setEditingIndex(null);
    setExcelFile(null);
    setNotice("");
    setScreen("product");
  };

  const openEditProduct = (index) => {
    const selected = products[index];
    setProduct({ ...EMPTY_PRODUCT, ...selected });
    setImages([]);
    setEditingIndex(index);
    setNotice("");
    setScreen("product");
  };

  const handleImages = (e) => {
    const files = Array.from(e.target.files || []);
    const valid = files.filter((f) => f.type.startsWith("image/"));

    setImages((prev) => [
      ...prev,
      ...valid.map((file) => ({
        file,
        preview: URL.createObjectURL(file),
      })),
    ]);

    e.target.value = "";
  };

  const removeImage = (index) => {
    setImages((prev) => {
      URL.revokeObjectURL(prev[index].preview);
      return prev.filter((_, i) => i !== index);
    });
  };

  const toggleOccasion = (occasion) => {
    updateProduct(
      "occasions",
      product.occasions.includes(occasion)
        ? product.occasions.filter((x) => x !== occasion)
        : [...product.occasions, occasion]
    );
  };

  const saveProduct = (e) => {
    e.preventDefault();

    if (!product.title.trim() || !product.sku.trim()) {
      setNotice("Please enter Product Title and SKU.");
      return;
    }

    const nextProduct = {
      ...product,
      images: images.map((x) => x.preview),
    };

    if (editingIndex !== null) {
      setProducts((prev) =>
        prev.map((p, i) =>
          i === editingIndex ? nextProduct : p
        )
      );
    } else {
      setProducts((prev) => [...prev, nextProduct]);
    }

    setScreen("catalog");
    setNotice(
      "Product added to this temporary preview. Backend saving is not connected yet."
    );
  };

  const handleBulkUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setExcelFile(file);
    setNotice(
      "Excel selected. Bulk processing will be connected later."
    );
  };

  const deleteProduct = (index) => {
    if (!window.confirm("Remove this product from the preview?")) return;
    setProducts((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="dmg-page">
      <nav className="dmg-crumbs">
        <Link href="/admin">Admin</Link>
        <span>/</span>
        <Link href="/admin/designers">Designers</Link>
        <span>/</span>
        <span>{screen === "product" ? "Product Form" : "Manage Designer"}</span>
      </nav>

      <header className="dmg-header">
        <div>
          <p className="dmg-eyebrow">DESIGNER MANAGEMENT</p>
          <h1>
            {screen === "product"
              ? editingIndex !== null
                ? "Edit Product"
                : "Add New Product"
              : "Manage Designer"}
          </h1>
          <p>
            {screen === "product"
              ? "Enter product details or upload your Excel line sheet."
              : "Manage designer information and product catalog."}
          </p>
        </div>

        {screen === "product" && (
          <button
            className="dmg-secondary"
            onClick={() => setScreen("catalog")}
            type="button"
          >
            Back to products
          </button>
        )}
      </header>

      {notice && (
        <div className="dmg-notice">
          {notice}
          <button type="button" onClick={() => setNotice("")}>×</button>
        </div>
      )}

      {screen === "catalog" ? (
        <>
          <section className="dmg-card">
            <div className="dmg-section-head">
              <div>
                <h2>Designer Details</h2>
                <p>Basic information about this designer.</p>
              </div>
              <span className="dmg-id">ID: {String(designerId)}</span>
            </div>

            <div className="dmg-grid">
              <label className="dmg-field">
                Designer Name
                <input
                  value={designer.name}
                  onChange={(e) =>
                    setDesigner({ ...designer, name: e.target.value })
                  }
                  placeholder="Designer name"
                />
              </label>

              <label className="dmg-field">
                URL Slug
                <input
                  value={designer.slug}
                  onChange={(e) =>
                    setDesigner({ ...designer, slug: e.target.value })
                  }
                  placeholder="designer-slug"
                />
              </label>

              <label className="dmg-field">
                Status
                <select
                  value={designer.status}
                  onChange={(e) =>
                    setDesigner({ ...designer, status: e.target.value })
                  }
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </label>
            </div>
          </section>

          <section className="dmg-card">
            <div className="dmg-section-head dmg-product-heading">
              <div>
                <h2>Product Catalog</h2>
                <p>Manage all products under this designer.</p>
              </div>

              <button
                type="button"
                className="dmg-primary"
                onClick={openAddProduct}
              >
                + Add Product
              </button>
            </div>

            <label className="dmg-bulk">
              <input
                type="file"
                accept=".xlsx,.xls,.csv"
                hidden
                onChange={handleBulkUpload}
              />
              <span className="dmg-upload-icon">↑</span>
              <strong>
                {excelFile ? excelFile.name : "Bulk Upload Products"}
              </strong>
              <span>
                Upload your Excel / CSV line sheet
              </span>
              <small>Supported: XLSX, XLS, CSV</small>
            </label>

            {excelFile && (
              <button
                type="button"
                className="dmg-remove-file"
                onClick={() => setExcelFile(null)}
              >
                Remove selected file
              </button>
            )}

            <div className="dmg-product-stats">
              <div>
                <strong>{products.length}</strong>
                <span>Total Products</span>
              </div>
              <div>
                <strong>{products.filter((p) => p.title).length}</strong>
                <span>Added in Preview</span>
              </div>
            </div>

            {products.length === 0 ? (
              <div className="dmg-empty">
                <div className="dmg-empty-icon">◇</div>
                <h3>No products added yet</h3>
                <p>Start adding products to this designer's catalog.</p>
                <button
                  type="button"
                  className="dmg-primary"
                  onClick={openAddProduct}
                >
                  + Add First Product
                </button>
              </div>
            ) : (
              <div className="dmg-table-wrap">
                <table className="dmg-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>SKU</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Occasions</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p, index) => (
                      <tr key={`${p.sku}-${index}`}>
                        <td>
                          <strong>{p.title}</strong>
                          <small>{p.colour}</small>
                        </td>
                        <td>{p.sku}</td>
                        <td>{p.category}</td>
                        <td>₹{p.price || "—"}</td>
                        <td>{p.occasions.join(", ") || "—"}</td>
                        <td>
                          <div className="dmg-row-actions">
                            <button
                              type="button"
                              onClick={() => openEditProduct(index)}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteProduct(index)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <div className="dmg-footer-actions">
            <Link href="/admin/designers" className="dmg-secondary">
              Back to Designers
            </Link>
            <button
              type="button"
              className="dmg-primary"
              onClick={() =>
                setNotice("Designer save will be connected with the backend later.")
              }
            >
              Save Designer Details
            </button>
          </div>
        </>
      ) : (
        <form onSubmit={saveProduct}>
          <section className="dmg-card">
            <div className="dmg-section-head">
              <div>
                <h2>Bulk Product Upload</h2>
                <p>Upload a designer's Excel line sheet.</p>
              </div>
            </div>

            <label className="dmg-bulk">
              <input
                type="file"
                accept=".xlsx,.xls,.csv"
                hidden
                onChange={handleBulkUpload}
              />
              <span className="dmg-upload-icon">↑</span>
              <strong>
                {excelFile ? excelFile.name : "Choose Excel / CSV file"}
              </strong>
              <span>Click to browse your product line sheet</span>
              <small>XLSX, XLS, CSV</small>
            </label>
          </section>

          <section className="dmg-card">
            <div className="dmg-section-head">
              <div>
                <h2>Product Information</h2>
                <p>Enter the product details from your Excel sheet.</p>
              </div>
            </div>

            <div className="dmg-grid">
              {FIELDS.map(([key, label, placeholder]) => (
                <label className="dmg-field" key={key}>
                  {label}
                  <input
                    type={key === "price" ? "number" : "text"}
                    min={key === "price" ? "0" : undefined}
                    value={product[key]}
                    onChange={(e) => updateProduct(key, e.target.value)}
                    placeholder={placeholder}
                  />
                </label>
              ))}

              <label className="dmg-field dmg-full">
                Description
                <textarea
                  rows={5}
                  value={product.description}
                  onChange={(e) => updateProduct("description", e.target.value)}
                  placeholder="Enter full product description..."
                />
              </label>

              <label className="dmg-field dmg-full">
                Wash Care
                <textarea
                  rows={2}
                  value={product.washCare}
                  onChange={(e) => updateProduct("washCare", e.target.value)}
                  placeholder="Enter wash care instructions"
                />
              </label>
            </div>
          </section>

          <section className="dmg-card">
            <div className="dmg-section-head">
              <div>
                <h2>Occasion & Style</h2>
                <p>Select all occasions that match this product.</p>
              </div>
            </div>

            <div className="dmg-occasion-grid">
              {OCCASIONS.map((occasion) => (
                <label
                  key={occasion}
                  className={
                    product.occasions.includes(occasion)
                      ? "dmg-occasion selected"
                      : "dmg-occasion"
                  }
                >
                  <input
                    type="checkbox"
                    checked={product.occasions.includes(occasion)}
                    onChange={() => toggleOccasion(occasion)}
                  />
                  {occasion}
                </label>
              ))}
            </div>
          </section>

          <section className="dmg-card">
            <div className="dmg-section-head">
              <div>
                <h2>Product Images</h2>
                <p>Upload multiple product images.</p>
              </div>
            </div>

            <label className="dmg-image-upload">
              <input
                type="file"
                accept="image/*"
                multiple
                hidden
                onChange={handleImages}
              />
              <span className="dmg-upload-icon">↑</span>
              <strong>Upload Product Images</strong>
              <small>Click to select multiple images</small>
            </label>

            <div className="dmg-image-grid">
              {images.map((img, index) => (
                <div className="dmg-image-item" key={`${img.file.name}-${index}`}>
                  <img src={img.preview} alt={img.file.name} />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                  >
                    ×
                  </button>
                  <small>{img.file.name}</small>
                </div>
              ))}
            </div>
          </section>

          <div className="dmg-footer-actions">
            <button
              type="button"
              className="dmg-secondary"
              onClick={() => setScreen("catalog")}
            >
              Cancel
            </button>
            <button type="submit" className="dmg-primary">
              {editingIndex !== null ? "Update Product" : "Add Product"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
