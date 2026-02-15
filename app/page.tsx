
// "use client";

// import { useEffect, useState } from "react";
// import { supabase } from "@/lib/supabaseClient";
// import AuthButton from "@/components/AuthButton";
// import BookmarkForm from "@/components/BookmarkForm";
// import BookmarkList from "@/components/BookmarkList";

// export default function Home() {
//   const [user, setUser] = useState<any>(null);
//   const [bookmarks, setBookmarks] = useState<any[]>([]);

//   useEffect(() => {
//     getUser();
//   }, []);

//   const getUser = async () => {
//     const { data } = await supabase.auth.getUser();
//     setUser(data.user);
//     if (data.user) fetchBookmarks();
//   };

//   const fetchBookmarks = async () => {
//     const { data } = await supabase
//       .from("bookmarks")
//       .select("*")
//       .order("created_at", { ascending: false });

//     setBookmarks(data || []);
//   };

//   // Realtime subscription
//   useEffect(() => {
//     const channel = supabase
//       .channel("realtime-bookmarks")
//       .on(
//         "postgres_changes",
//         { event: "*", schema: "public", table: "bookmarks" },
//         fetchBookmarks
//       )
//       .subscribe();

//     return () => {
//       supabase.removeChannel(channel);
//     };
//   }, []);

//   return (
//     <div className="max-w-2xl mx-auto">
//       <div className="flex justify-between mb-6">
//         <h1 className="text-2xl font-bold">Smart Bookmark App</h1>
//         <AuthButton user={user} />
//       </div>

//       {user ? (
//         <>
//           <BookmarkForm user={user} refresh={fetchBookmarks} />
//           <BookmarkList bookmarks={bookmarks} refresh={fetchBookmarks} />
//         </>
//       ) : (
//         <p>Please login to manage bookmarks</p>
//       )}
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import AuthButton from "@/components/AuthButton";
import BookmarkForm from "@/components/BookmarkForm";
import BookmarkList from "@/components/BookmarkList";

export default function Home() {
  const [user, setUser] = useState<any>(null);
  const [bookmarks, setBookmarks] = useState<any[]>([]);

  useEffect(() => {
    let cleanup: any;

    const init = async () => {
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        setUser(data.user);
        await fetchBookmarks();
        cleanup = subscribeToChanges(data.user.id);
      }
    };

    init();

    return () => {
      if (cleanup) cleanup();
    };
  }, []);


  const fetchBookmarks = async () => {
    const { data } = await supabase
      .from("bookmarks")
      .select("*")
      .order("created_at", { ascending: false });

    setBookmarks(data || []);
  };

  const subscribeToChanges = (userId: string) => {
    const channel = supabase
      .channel("bookmarks-realtime")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "bookmarks",
          filter: `user_id=eq.${userId}`, // important: only this user's data
        },
        (payload) => {
          console.log("Realtime event:", payload);

          if (payload.eventType === "INSERT") {
            // setBookmarks((prev) => [payload.new, ...prev]);
            setBookmarks((prev) => {
              const exists = prev.some((b) => b.id === payload.new.id);
              if (exists) return prev;
              return [payload.new, ...prev];
            });
          }

          if (payload.eventType === "DELETE") {
            setBookmarks((prev) =>
              prev.filter((item) => item.id !== payload.old.id)
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  };

  return (
  <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
      <h1 className="text-2xl sm:text-3xl font-bold text-center sm:text-left">
        Smart Bookmark App
      </h1>
      <AuthButton user={user} />
    </div>

    {user ? (
      <div className="flex flex-col gap-6">
        <BookmarkForm user={user} refresh={fetchBookmarks} />

        <BookmarkList bookmarks={bookmarks} refresh={fetchBookmarks} />
      </div>
    ) : (
      <p className="text-center py-40 text-gray-600">
        Please login to manage bookmarks
      </p>
    )}
  </div>
);

}
