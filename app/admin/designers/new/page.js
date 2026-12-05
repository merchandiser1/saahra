
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import "./new.css";

const ICONS = {
  chevronRight: <path d="m9 6 6 6-6 6" />,
  chevronDown: <path d="m6 9 6 6 6-6" />,
};

function Icon({ name, size = 20, ...rest }) {
  return (
    <svg
      width={size}
      height={size}   
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {ICONS[name]}
    </svg>
  );
}

const slugify = (s) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export default function AddDesignerPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    slug: "",
    status: "active",
  });

  const [slugTouched, setSlugTouched] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [saving, setSaving] = useState(false);

  const set = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
  };

  const onName = (value) => {
    setForm((f) => ({
      ...f,
      name: value,
      slug: slugTouched ? f.slug : slugify(value),
    }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    const next = {};

    if (!form.name.trim()) {
      next.name = "Enter the designer name.";
    }

    if (!form.slug.trim()) {
      next.slug = "Enter a URL slug.";
    }

    setErrors(next);
    setSubmitError("");

    if (Object.keys(next).length) return;

    setSaving(true);

    try {
      const body = new FormData();

      body.append("name", form.name.trim());
      body.append("slug", form.slug.trim());
      body.append("status", form.status);

      const res = await fetch("/api/admin/designers", {
        method: "POST",
        body,
      });

      const json = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          json.error || "Could not save the designer."
        );
      }

      window.dispatchEvent(new Event("designers:updated"));

      router.push("/admin/designers");
      router.refresh();

    } catch (err) {
      setSubmitError(
        err.message || "Something went wrong."
      );
      setSaving(false);
    }
  };

  return (
    <>
      <nav className="adm-crumbs" aria-label="Breadcrumb">
        <Link href="/admin">Admin</Link>
        <Icon name="chevronRight" size={14} />

        <Link href="/admin/designers">Designers</Link>
        <Icon name="chevronRight" size={14} />

        <span aria-current="page">Add Designer</span>
      </nav>

      <div className="adm-page-head">
        <div>
          <h1 className="adm-title">Add Designer</h1>
          <p className="adm-sub">
            Add a new designer to your brand collection.
          </p>
        </div>
      </div>

      {submitError && (
        <div className="adm-alert" role="alert">
          {submitError}
        </div>
      )}

      <form
        className="adm-form"
        onSubmit={onSubmit}
        noValidate
      >
        <section className="adm-panel adm-form-main">

          <div className="adm-field">
            <label htmlFor="d-name">Designer name</label>

            <input
              id="d-name"
              type="text"
              value={form.name}
              onChange={(e) => onName(e.target.value)}
              placeholder="e.g. Neora"
            />

            {errors.name && (
              <span className="adm-err">
                {errors.name}
              </span>
            )}
          </div>

          <div className="adm-field">
            <label htmlFor="d-slug">URL slug</label>

            <div className="adm-slug">
              <span>/designers/</span>

              <input
                id="d-slug"
                type="text"
                value={form.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  set("slug", slugify(e.target.value));
                }}
                placeholder="neora"
              />
            </div>

            {errors.slug && (
              <span className="adm-err">
                {errors.slug}
              </span>
            )}
          </div>

        </section>

        <aside className="adm-form-side">
          <section className="adm-panel">

            <div className="adm-field">
              <label htmlFor="d-status">Status</label>

              <div className="adm-select adm-select-block">
                <select
                  id="d-status"
                  value={form.status}
                  onChange={(e) =>
                    set("status", e.target.value)
                  }
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>

                <Icon name="chevronDown" size={16} />
              </div>
            </div>

          </section>

          <div className="adm-form-actions">
            <button
              type="submit"
              className="adm-btn adm-btn-dark"
              disabled={saving}
            >
              {saving ? "Saving..." : "Save designer"}
            </button>

            <Link
              href="/admin/designers"
              className="adm-btn adm-btn-light"
            >
              Cancel
            </Link>
          </div>
        </aside>
      </form>
    </>
  );
}
