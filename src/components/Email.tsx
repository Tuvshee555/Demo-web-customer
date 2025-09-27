"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { User } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export const Email = () => {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const email = localStorage.getItem("email");
    setUserEmail(email);
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem("token");
    router.push("/log-in");
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="border rounded-full h-full w-[44px] flex items-center justify-center bg-white cursor-pointer">
          <User />
        </div>
      </DialogTrigger>

      <DialogContent className="w-[250px] p-4 h-[150px] flex flex-col justify-between">
        <DialogHeader>
          <DialogTitle className="truncate">{userEmail}</DialogTitle>
        </DialogHeader>

        <DialogFooter>
          <Button onClick={handleSignOut} type="button">
            Sign out
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
