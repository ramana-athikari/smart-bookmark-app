"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function BookmarkForm({ user, refresh }: any) {
    const [title, setTitle] = useState("");
    const [url, setUrl] = useState("");
    const [errors, setErrors] = useState<{ title?: string; url?: string }>({});

    const addBookmark = async () => {

        const newErrors: any = {};

        if (!title.trim()) newErrors.title = "Title is required";
        if (!url.trim()) newErrors.url = "URL is required";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});

        await supabase.from("bookmarks").insert([
            {
                title,
                url,
                user_id: user.id,
            },
        ]);

        setTitle("");
        setUrl("");
        refresh();
    };

    return (
        <div className="flex flex-col sm:flex-row gap-2 mb-4">
            <div className="flex-1 flex flex-col">
                <input
                    className={`border p-2 rounded ${errors.title ? "border-red-500" : "border-gray-300"
                        }`}
                    placeholder="Title"
                    value={title}
                    onChange={(e) => {
                        setTitle(e.target.value);
                        if (errors.title) setErrors({ ...errors, title: undefined });
                    }}
                />
                {errors.title && (
                    <p className="text-red-500 text-sm mt-1">{errors.title}</p>
                )}
            </div>

            <div className="flex-1 flex flex-col">
                <input
                    className={`border p-2 rounded ${errors.url ? "border-red-500" : "border-gray-300"
                        }`}
                    placeholder="URL"
                    value={url}
                    onChange={(e) => {
                        setUrl(e.target.value);
                        if (errors.url) setErrors({ ...errors, url: undefined });
                    }}
                />
                {errors.url && (
                    <p className="text-red-500 text-sm mt-1">{errors.url}</p>
                )}
            </div>

            <div className="flex-shrink-0">
                <button
                    onClick={addBookmark}
                    className="bg-green-500 text-white px-4 py-2 rounded w-full sm:w-auto"
                >
                    Add
                </button>
            </div>
        </div>
    );

}