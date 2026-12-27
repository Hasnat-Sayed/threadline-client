import { formatDate } from "@/lib/formatDate";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getMe } from "@/service/getMe";
import { Suspense } from "react";
import { ProfileForm } from "./ProfileForm";
import { ProfileSkeleton } from "./ProfileSkeleton";

async function ProfileDetails() {
  const result = await getMe();

  if (!result.success) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        Could not load your profile.
      </p>
    );
  }

  const user = result.data.profile;
  // Old data can hold text that is not a URL, so skip it
  const savedPhoto = user.profile?.profilePhoto ?? "";
  const photo = /^https?:\/\//.test(savedPhoto) ? savedPhoto : "";
  const bio = user.profile?.bio ?? "";

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Avatar className="size-16">
          {photo && <AvatarImage src={photo} alt={user.name} />}
          <AvatarFallback className="text-lg">
            {user.name.charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-semibold">{user.name}</p>
            <Badge variant="secondary">{user.role}</Badge>
          </div>
          <p className="truncate text-sm text-muted-foreground">{user.email}</p>
          <p className="text-xs text-muted-foreground">
            Joined {formatDate(user.createdAt)}
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Edit profile</CardTitle>
        </CardHeader>
        <CardContent>
          <ProfileForm name={user.name} bio={bio} profilePhoto={photo} />
        </CardContent>
      </Card>
    </div>
  );
}

// Used on the profile page of USER, AUTHOR and ADMIN.
// The outer div matches the other dashboard pages, the inner one keeps the form narrow.
export function ProfileView() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-2xl space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">My Profile</h1>
          <p className="text-sm text-muted-foreground">
            View and update your account details.
          </p>
        </div>
        <Suspense fallback={<ProfileSkeleton />}>
          <ProfileDetails />
        </Suspense>
      </div>
    </div>
  );
}
