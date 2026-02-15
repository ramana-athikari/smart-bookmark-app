"use client";

import { supabase } from "@/lib/supabaseClient";

export default function BookmarkList({ bookmarks, refresh} : any) {
    const deleteBookmark = async (id:string) =>{
        await supabase.from("bookmarks").delete().eq("id", id);
        refresh();
    };

    return(
        <div className="space-y-3">
            {bookmarks.map((bookmark : any)=>(
                <div
                    key={bookmark.id}
                    className="bg-white p-4 rounded shadow flex justify-between"
                >
                    <div>
                        <h3 className="font-bold">{bookmark.title}</h3>
                        <a 
                            href={bookmark.url}
                            target="_blank"
                            className="text-blue-500 text-sm"
                        >
                            {bookmark.url}
                        </a>
                    </div>
                    <button
                        onClick={() => deleteBookmark(bookmark.id)}
                        className="text-red-500"
                    >
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}