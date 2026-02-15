"use client";

import { supabase } from "@/lib/supabaseClient";

export default function BookmarkList({ bookmarks, refresh }: any) {
    const deleteBookmark = async (id: string) => {
        await supabase.from("bookmarks").delete().eq("id", id);
        refresh();
    };

    return (

        <div className="space-y-3">
            {bookmarks.map((bookmark: any) => (
                <div
                    key={bookmark.id}
                    className="bg-white p-4 rounded shadow flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2"
                >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4">
                        <h3 className="font-bold">{bookmark.title}</h3>
                        <a
                            href={bookmark.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-500 text-sm break-words"
                        >
                            {bookmark.url}
                        </a>
                    </div>

                    <div className="flex-shrink-0">
                        <button
                            onClick={() => deleteBookmark(bookmark.id)}
                            className="text-red-500 hover:text-red-600 mt-2 sm:mt-0"
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>

    );
}