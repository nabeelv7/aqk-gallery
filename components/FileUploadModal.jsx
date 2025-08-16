"use client";

import { uploadImage } from "@/app/actions";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { CloudUpload, LoaderCircle } from "lucide-react";
import { redirect } from "next/navigation";
import { useEffect, useState } from "react";
import { useFormStatus } from "react-dom";

export default function FileUploadModal() {
    const [preview, setPreview] = useState(null);
    const [url, setUrl] = useState("");
    const { pending } = useFormStatus();

    useEffect(() => console.log(preview))

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button><CloudUpload /> Upload Image</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Upload Image</DialogTitle>
                </DialogHeader>

                <form action={async (formData) => {
                    const url = await uploadImage(formData)
                    setUrl(url);
                    redirect(url);
                }}>
                    <label
                        htmlFor="image"
                        className={`w-full flex justify-center items-center md:h-100 h-70 bg-card rounded-[var(--radius)] border border-dashed cursor-pointer ${preview ? "hidden" : ""}`}
                    >
                        <CloudUpload size={100} className="opacity-80" />
                    </label>
                    <input
                        id="image"
                        type="file"
                        name="image"
                        className="hidden"
                        accept="image/*"
                        onChange={(e) => {
                            const file = e.target.files[0];
                            if (file) setPreview(URL.createObjectURL(file));
                        }}
                    />

                    {preview && <>
                        <img
                            src={preview}
                            alt="preview image"
                            className="w-full aspect-square object-cover rounded"
                        />

                        {/* submit button */}
                        <SubmitButton />
                    </>}
                </form>
            </DialogContent>
        </Dialog >
    );
}

function SubmitButton() {
    const { pending } = useFormStatus();

    return (
        <Button asChild>
            <button type="submit" className="w-full mt-2" disabled={pending}>
                {pending && <LoaderCircle className="animate-spin" />}
                {pending ? "Uploading..." : "Upload"}
            </button>
        </Button>
    );
}