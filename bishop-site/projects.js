/* ============================================================
   BISHOP PORTFOLIO CONTENT  (this is the only file you edit)
   ------------------------------------------------------------
   ADD A PROJECT: copy one { ... } block inside "projects",
   paste it under the last one (keep the comma), change the text.
   - category : groups the filter buttons (new names appear automatically)
   - featured : true shows it in the top row (first 3 are used)
   - ratio    : "landscape" or "portrait" (match the video's shape)
   - thumb    : optional, e.g. "assets/my-frame.jpg" (upload to assets/)
   - published: set to false to hide a project without deleting it
   Straight quotes only ("like this"). Keep every comma.
   ============================================================ */
window.SITE = {
  stats: { projects: "12", years: "2", views: "1.4M" },

  projects: [
    { title: "Hearing God", category: "Fellowship", meta: "Fellowship / BSFUI", linkLabel: "Watch on YouTube",
      url: "https://youtu.be/MnKPnpyTV98", ratio: "landscape", featured: true, thumb: "https://img.youtube.com/vi/MnKPnpyTV98/hqdefault.jpg" },
    { title: "Drama Night Invitation", category: "Promo", meta: "Event promotion / BSFUI", linkLabel: "View on Instagram",
      url: "https://www.instagram.com/reel/DdGrAiDMqFP/", ratio: "portrait", featured: true, thumb: "" },
    { title: "TOOF Table Tennis, Edited Version", category: "Sports", meta: "Sports / Event editing", linkLabel: "View on TikTok",
      url: "https://www.tiktok.com/@danielfasina/video/7586851018961407239", ratio: "portrait", featured: true, thumb: "" },
    { title: "Hall Rally", category: "Events", meta: "Event documentation", linkLabel: "View on TikTok", tag: "Preliminary edit",
      url: "https://www.tiktok.com/@danielfasina/video/7586872935344901383", ratio: "portrait", thumb: "" },
    { title: "TOOF Table Tennis, iPhone Memories Version", category: "Events", meta: "Original compilation", linkLabel: "View on TikTok", tag: "Companion piece",
      url: "https://www.tiktok.com/@danielfasina/video/7586819933904850183", ratio: "portrait", thumb: "" }
  ],

  testimonials: [
    { quote: "[Paste Triowave's testimonial here]", name: "Triowave", handle: "officialcanozia" }
  ],

  contact: { formEndpoint: "https://formsubmit.co/ajax/danielfaina25@gmail.com", email: "danielfaina25@gmail.com", whatsapp: "+2348146734535", instagram: "fasina_daniel", tiktok: "danielfasina" },

  collections: [
    { title: "Comedy Skit Editing",
      creator: "@official_canozie",
      role: "Video editor",
      platform: "TikTok",
      intro: "Short comedy skits I edited for TikTok creator @official_canozie. The videos and the account belong to the creator; I was the editor.",
      items: [
        { label: "Comedy Skit Edit 01", url: "https://www.tiktok.com/@official_canozie/video/7576663289573281031", thumb: "" },
        { label: "Comedy Skit Edit 02", url: "https://www.tiktok.com/@official_canozie/video/7570629154207501580", thumb: "" },
        { label: "Comedy Skit Edit 03", url: "https://www.tiktok.com/@official_canozie/video/7567463865449975096", thumb: "" },
        { label: "Comedy Skit Edit 04", url: "https://www.tiktok.com/@official_canozie/video/7566555541867187467", thumb: "" },
        { label: "Comedy Skit Edit 05", url: "https://www.tiktok.com/@official_canozie/video/7562535281274965259", thumb: "" },
        { label: "Comedy Skit Edit 06", url: "https://www.tiktok.com/@official_canozie/video/7558206682313018680", thumb: "" },
        { label: "Comedy Skit Edit 07", url: "https://www.tiktok.com/@official_canozie/video/7554116587096132871", thumb: "" }
      ] }
  ]
};
