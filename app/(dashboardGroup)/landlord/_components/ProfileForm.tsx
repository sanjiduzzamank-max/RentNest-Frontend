
"use client";

import { useState } from "react";
import {
  Camera,
  Check,
  Loader2,
  Mail,
  Save,
  User,
} from "lucide-react";

import {
  updateMyProfileAction,
  type UserProfile,
} from "../_actions/profileActions";

type ProfileFormProps = {
  profile: UserProfile;
};

const ProfileForm = ({ profile }: ProfileFormProps) => {
  const [name, setName] = useState(profile.name || "");
  const [email, setEmail] = useState(profile.email || "");
  const [profilePhoto, setProfilePhoto] = useState(
    profile.profile?.profilePhoto || ""
  );
  const [bio, setBio] = useState(profile.profile?.bio || "");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const result = await updateMyProfileAction({
        name: name.trim(),
        email: email.trim(),
        profilePhoto: profilePhoto.trim() || undefined,
        bio: bio.trim() || undefined,
      });

      if (!result.success) {
        setError(
          result.message || "Failed to update profile."
        );
        return;
      }

      setSuccess(
        result.message || "Profile updated successfully."
      );
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  const initials =
    name.trim().charAt(0).toUpperCase() || "L";

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
    
      <aside className="h-fit rounded-2xl border bg-background p-6 shadow-sm">
        <div className="flex flex-col items-center text-center">
          <div className="relative">
            {profilePhoto ? (
              <img
                src={profilePhoto}
                alt={name}
                className="h-28 w-28 rounded-full border-4 border-background object-cover shadow-md"
              />
            ) : (
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-primary/10 text-3xl font-bold text-primary">
                {initials}
              </div>
            )}

            <div className="absolute bottom-1 right-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-primary text-primary-foreground">
              <Camera className="h-4 w-4" />
            </div>
          </div>

          <h2 className="mt-5 text-lg font-semibold">
            {name || "Landlord"}
          </h2>

          <p className="mt-1 break-all text-sm text-muted-foreground">
            {email}
          </p>

          <span className="mt-4 inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {profile.role}
          </span>

          {bio && (
            <p className="mt-5 text-sm leading-6 text-muted-foreground">
              {bio}
            </p>
          )}
        </div>
      </aside>

     
      <section className="rounded-2xl border bg-background shadow-sm">
        <div className="border-b px-5 py-5 sm:px-6">
          <h2 className="text-lg font-semibold">
            Personal Information
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Update your account and profile information.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 p-5 sm:p-6"
        >
          {success && (
            <div className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              <Check className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{success}</span>
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium"
            >
              Full Name
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="name"
                type="text"
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
                placeholder="Enter your full name"
                className="h-11 w-full rounded-lg border bg-background pl-10 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                required
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                placeholder="Enter your email"
                className="h-11 w-full rounded-lg border bg-background pl-10 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                required
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="profilePhoto"
              className="mb-2 block text-sm font-medium"
            >
              Profile Photo URL
            </label>
            <div className="relative">
              <Camera className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="profilePhoto"
                type="url"
                value={profilePhoto}
                onChange={(event) =>
                  setProfilePhoto(event.target.value)
                }
                placeholder="https://example.com/photo.jpg"
                className="h-11 w-full rounded-lg border bg-background pl-10 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Add a publicly accessible image URL.
            </p>
          </div>

          <div>
            <label
              htmlFor="bio"
              className="mb-2 block text-sm font-medium"
            >
              Bio
            </label>
            <textarea
              id="bio"
              value={bio}
              onChange={(event) =>
                setBio(event.target.value)
              }
              placeholder="Tell tenants a little about yourself..."
              rows={5}
              maxLength={500}
              className="w-full resize-none rounded-lg border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
            <div className="mt-1 text-right text-xs text-muted-foreground">
              {bio.length}/500
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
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
        </form>
      </section>
    </div>
  );
};

export default ProfileForm;