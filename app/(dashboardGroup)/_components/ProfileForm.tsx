"use client"

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useActionState, useEffect } from "react";
import { toast } from "sonner";
import { updateProfile } from "../_actions/updateProfile";

type ProfileFormProps = {
  name: string;
  bio: string;
  profilePhoto: string;
};

export function ProfileForm({ name, bio, profilePhoto }: ProfileFormProps) {
  const [state, action, pending] = useActionState(updateProfile, null);

  useEffect(() => {
    if (!state) return;

    if (state.success) {
      toast.success(state.message);
    } else {
      toast.error(state.message);
    }
  }, [state]);

  return (
    <form action={action} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" name="name" defaultValue={name} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="profilePhoto">Profile photo URL</Label>
        <Input
          id="profilePhoto"
          name="profilePhoto"
          type="url"
          defaultValue={profilePhoto}
          placeholder="https://..."
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="bio">Bio</Label>
        <Textarea
          id="bio"
          name="bio"
          defaultValue={bio}
          placeholder="Tell readers about yourself"
        />
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "Saving..." : "Save Changes"}
      </Button>
    </form>
  );
}
