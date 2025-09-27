"use client";

import { Button } from "@/components/ui/button";
import { ChevronRight, X, MapPin } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "sonner";
import { useAuth } from "@/app/provider/AuthProvider";

export const AddLocation = () => {
  const [address, setAddress] = useState("");
  const { userId, token } = useAuth();

  // Load saved address from localStorage on mount
  const savedAddress =
    typeof window !== "undefined" ? localStorage.getItem("address") : null;

  useEffect(() => {
    if (savedAddress) setAddress(savedAddress);
  }, [savedAddress]);

  const postAddress = async () => {
    try {
      const response = await axios.put(
        `http://localhost:4000/user/${userId}`,
        { address },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success("Successfully added location");
      console.log("Address updated successfully:", response.data);
      localStorage.setItem("address", address);
    } catch (error) {
      console.error("Error updating address:", error);
      toast.error("Failed to add location");
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="flex items-center gap-1 px-2 py-1 bg-black rounded-full text-xs sm:text-sm cursor-pointer max-w-[150px] sm:max-w-[200px] truncate">
          <MapPin size={14} stroke="#EF4444" />
          {address ? (
            <div className="flex items-center gap-1 truncate">
              <p className="text-white truncate">{address}</p>
              <X
                size={14}
                stroke="white"
                className="cursor-pointer shrink-0"
                onClick={(e) => {
                  e.stopPropagation();
                  setAddress("");
                  localStorage.removeItem("address");
                }}
              />
            </div>
          ) : (
            <>
              <span className="text-[#EF4444]">Address</span>
              {savedAddress && (
                <span className="text-[#71717a] truncate">{savedAddress}</span>
              )}
              <ChevronRight size={14} stroke="#71717a" />
            </>
          )}
        </div>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Delivery address</DialogTitle>
          <DialogDescription>
            Please enter your address details below.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <textarea
            className="border w-full rounded-md h-[100px] p-2 text-black focus:ring-2 focus:ring-black"
            placeholder={savedAddress || "Please provide your location"}
            rows={5}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setAddress("")}>
            Cancel
          </Button>
          <Button onClick={postAddress}>Deliver here</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
