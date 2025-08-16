"use server";

import { writeFile } from "fs/promises";
import path from "path";

export async function uploadImage(formData) {
    const file = formData.get("image");
    if (!file) return null;

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    const filePath = path.join(uploadsDir, file.name);

    // make sure directory exists
    await import("fs").then(fs => fs.mkdirSync(uploadsDir, { recursive: true }));

    await writeFile(filePath, buffer);

    // return the public URL
    return `/uploads/${file.name}`;
}
