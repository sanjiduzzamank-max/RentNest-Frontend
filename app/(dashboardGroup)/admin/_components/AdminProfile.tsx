
"use client";

import { useEffect, useState } from "react";
import {
  BadgeCheck,
  CalendarDays,
  Loader2,
  Mail,
  Pencil,
  Phone,
  Save,
  ShieldCheck,
  User,
  X,
} from "lucide-react";

import {
  getAdminProfileAction,
  updateAdminProfileAction,
  type AdminProfile as AdminProfileType,
} from "../_actions/adminActions";

export default function AdminProfile() {
  const [profile, setProfile] = useState<AdminProfileType | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    profilePhoto: "",
    bio: "",
  });

  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const result = await getAdminProfileAction();

        if (!result.success) {
          setError(result.message || "Failed to load admin profile.");
          return;
        }

        const adminProfile = result.data ?? null;
        setProfile(adminProfile);

        if (adminProfile) {
          setForm({
            name: adminProfile.name ?? "",
            email: adminProfile.email ?? "",
            profilePhoto: adminProfile.profile?.profilePhoto ?? "",
            bio: adminProfile.profile?.bio ?? "",
          });
        }
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleChange = (
    field: "name" | "email" | "profilePhoto" | "bio",
    value: string
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleEdit = () => {
    if (!profile) return;

    setMessage("");
    setError("");

    setForm({
      name: profile.name ?? "",
      email: profile.email ?? "",
      profilePhoto: profile.profile?.profilePhoto ?? "",
      bio: profile.profile?.bio ?? "",
    });

    setEditing(true);
  };

  const handleCancel = () => {
    if (profile) {
      setForm({
        name: profile.name ?? "",
        email: profile.email ?? "",
        profilePhoto: profile.profile?.profilePhoto ?? "",
        bio: profile.profile?.bio ?? "",
      });
    }

    setEditing(false);
    setError("");
    setMessage("");
  };

  const handleUpdate = async () => {
    if (!form.name.trim()) {
      setError("Name is required.");
      return;
    }

    if (!form.email.trim()) {
      setError("Email is required.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const result = await updateAdminProfileAction({
        name: form.name.trim(),
        email: form.email.trim(),
        profilePhoto: form.profilePhoto.trim() || null,
        bio: form.bio.trim() || null,
      });

      if (!result.success) {
        setError(result.message || "Failed to update profile.");
        return;
      }

      const updatedProfile = result.data ?? null;
      setProfile(updatedProfile);

      if (updatedProfile) {
        setForm({
          name: updatedProfile.name ?? "",
          email: updatedProfile.email ?? "",
          profilePhoto: updatedProfile.profile?.profilePhoto ?? "",
          bio: updatedProfile.profile?.bio ?? "",
        });
      }

      setEditing(false);
      setMessage(result.message || "Profile updated successfully.");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong while updating profile."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-100 items-center justify-center rounded-2xl border bg-background shadow-sm">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" />
          Loading profile...
        </div>
      </div>
    );
  }

  if (error && !profile) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-600">
        {error}
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="rounded-2xl border bg-background p-10 text-center shadow-sm">
        <ShieldCheck className="mx-auto h-10 w-10 text-muted-foreground" />
        <h3 className="mt-4 font-semibold">Profile not found</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Unable to load administrator profile.
        </p>
      </div>
    );
  }

  const isActive = profile.userStatus === "ACTIVE";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-primary">Administration</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            Admin Profile
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Manage your administrator account information.
          </p>
        </div>

        {!editing ? (
          <button
            type="button"
            onClick={handleEdit}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            <Pencil className="h-4 w-4" />
            Edit Profile
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCancel}
              disabled={saving}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-medium transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
            >
              <X className="h-4 w-4" />
              Cancel
            </button>

            <button
              type="button"
              onClick={handleUpdate}
              disabled={saving}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Save Changes
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {message && (
        <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
          {message}
        </div>
      )}

      {error && profile && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
          {error}
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border bg-background shadow-sm">
        <div className="border-b bg-muted/20 px-6 py-8 sm:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            {profile.profile?.profilePhoto ? (
              <img
                src={profile.profile.profilePhoto}
                alt={profile.name}
                className="h-20 w-20 shrink-0 rounded-2xl object-cover"
              />
            ) : (
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <ShieldCheck className="h-10 w-10" />
              </div>
            )}

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-bold">{profile.name}</h2>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${
                    isActive
                      ? "border-green-200 bg-green-50 text-green-700"
                      : "border-red-200 bg-red-50 text-red-700"
                  }`}
                >
                  <BadgeCheck className="h-3.5 w-3.5" />
                  {profile.userStatus}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                Administrator Account
              </p>
            </div>
          </div>
        </div>

        {editing ? (
          <div className="p-6 sm:p-8">
            <div className="mb-6">
              <h3 className="text-base font-semibold">Edit Profile</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Update your administrator account information.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="admin-name"
                  className="mb-2 block text-sm font-medium"
                >
                  Full Name
                </label>
                <input
                  id="admin-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="Enter your name"
                  className="h-11 w-full rounded-lg border bg-background px-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-2 block text-sm font-medium"
                >
                  Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder="Enter your email"
                  className="h-11 w-full rounded-lg border bg-background px-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="admin-profile-photo"
                  className="mb-2 block text-sm font-medium"
                >
                  Profile Photo URL
                </label>
                <input
                  id="admin-profile-photo"
                  type="url"
                  value={form.profilePhoto}
                  onChange={(e) => handleChange("profilePhoto", e.target.value)}
                  placeholder="https://example.com/profile.jpg"
                  className="h-11 w-full rounded-lg border bg-background px-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Enter a publicly accessible image URL.
                </p>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="admin-bio"
                  className="mb-2 block text-sm font-medium"
                >
                  Bio
                </label>
                <textarea
                  id="admin-bio"
                  value={form.bio}
                  onChange={(e) => handleChange("bio", e.target.value)}
                  placeholder="Write something about yourself..."
                  rows={5}
                  className="w-full resize-none rounded-lg border bg-background px-3 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-8">
            <div className="mb-5">
              <h3 className="text-base font-semibold">Account Information</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Your administrator account details.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border bg-muted/10 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-muted-foreground">
                      Full Name
                    </p>
                    <p className="mt-1 truncate text-sm font-semibold">
                      {profile.name || "Not available"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border bg-muted/10 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-muted-foreground">
                      Email
                    </p>
                    <p className="mt-1 truncate text-sm font-semibold">
                      {profile.email || "Not available"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border bg-muted/10 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-muted-foreground">
                      Phone
                    </p>
                    <p className="mt-1 truncate text-sm font-semibold">
                      {profile.phone || "Not available"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border bg-muted/10 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-muted-foreground">
                      Role
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {profile.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {!editing && profile.profile?.bio && (
        <div className="rounded-2xl border bg-background p-6 shadow-sm sm:p-8">
          <h3 className="font-semibold">About</h3>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            {profile.profile.bio}
          </p>
        </div>
      )}

      <div className="rounded-2xl border bg-background p-6 shadow-sm sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <CalendarDays className="h-5 w-5 text-primary" />
          </div>

          <div className="min-w-0">
            <h3 className="font-semibold">Account Details</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Administrator account information.
            </p>

            <div className="mt-4 space-y-2 text-sm">
              <p className="break-all">
                <span className="text-muted-foreground">Account ID:</span>{" "}
                <span className="font-medium">{profile.id}</span>
              </p>

              <p>
                <span className="text-muted-foreground">Created:</span>{" "}
                <span className="font-medium">
                  {profile.createdAt
                    ? new Date(profile.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    : "Not available"}
                </span>
              </p>

              <p>
                <span className="text-muted-foreground">Last Updated:</span>{" "}
                <span className="font-medium">
                  {profile.updatedAt
                    ? new Date(profile.updatedAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    : "Not available"}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}