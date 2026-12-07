#!/usr/bin/env python3
"""Generate figcraft-cli run steps for adom-v2.figcraft (Adom Stores rebuild).

Design: homepage (10 sections) + product detail + admin dashboard frames.
Every image slot uses a real downloaded Pexels photo (design/photos/*.jpg).
Creator-story text uses explicit width + sizingH fill (fixes the old
right-edge overflow defect).
"""
import json

PH = "/home/hatch/workspace/materials-fashion-shop/design/photos"
OUT = "/home/hatch/workspace/materials-fashion-shop/design/adom-v2-steps.jsonl"

steps = []
def add(command, params=None, as_name=None):
    s = {"command": command}
    if params is not None:
        s["params"] = params
    if as_name:
        s["as"] = as_name
    steps.append(s)

def ref(name):
    return {"$ref": name}

def node(ntype, parent, name, text=None, props=None, as_name=None):
    p = {"type": ntype}
    if parent is not None:
        p["parent"] = ref(parent)
    if name:
        p["name"] = name
    if text is not None:
        p["text"] = text
    if props:
        p["props"] = props
    add("node.create", p, as_name)

def frame(parent, name, props, as_name=None, width=None, height=None, x=None, y=None):
    p = {"type": "frame", "name": name, "props": props}
    if parent is not None:
        p["parent"] = ref(parent)
    if width is not None:
        p["width"] = width
    if height is not None:
        p["height"] = height
    if x is not None:
        p["x"] = x
    if y is not None:
        p["y"] = y
    add("node.create", p, as_name)

def text(parent, name, txt, props, as_name=None):
    node("text", parent, name, txt, props, as_name)

def rect(parent, name, props, as_name=None, width=None, height=None):
    p = {"type": "rectangle", "parent": ref(parent), "name": name, "props": props}
    if width is not None:
        p["width"] = width
    if height is not None:
        p["height"] = height
    add("node.create", p, as_name)

def img(parent, name, path, width, height, as_name=None, x=None, y=None):
    params = {"path": path, "parent": ref(parent), "width": width,
              "height": height, "mode": "fill", "name": name}
    if x is not None: params["x"] = x
    if y is not None: params["y"] = y
    add("image.place", params, as_name)

# ---- tokens ----
add("variable.createCollection", {"name": "Adom", "modes": ["Light"]})
TOKENS = {
    "color/brand": "#1B5E3B", "color/brand-dark": "#134A2E",
    "color/brand-deep": "#0E3B22", "color/brand-900": "#082A17",
    "color/brand-50": "#EEF5EF", "color/cream": "#FAF7F2",
    "color/ink": "#1C1A17", "color/muted": "#5F594F", "color/line": "#E7DFD3",
    "color/amber": "#C9A227", "color/amber-text": "#7A5C00",
    "color/danger": "#B3261E", "color/white": "#FFFFFF",
}
for k, v in TOKENS.items():
    add("variable.create", {"collection": "Adom", "name": k, "type": "color",
                            "values": {"Light": v}})

# ---- page frame: Homepage 1440 wide, vertical auto layout ----
frame(None, "Homepage", {"layout": "vertical", "gap": 0, "sizingV": "hug",
                         "fill": "#FFFFFF"}, as_name="home", width=1440)

# 1. Announcement bar
frame("home", "Announcement bar", {"layout": "horizontal", "mainAlign": "center",
      "padding": [8, 16, 8, 16], "fill": "#0E3B22", "sizingH": "fill", "sizingV": "hug"}, as_name="ann")
text("ann", "ann-text", "Free delivery in Accra on orders over GH₵500 · New: The Ankara Edit · Pay on delivery",
     {"fontSize": 13, "fontFamily": "Manrope", "fontStyle": "Semi Bold", "fill": "#FAF7F2", "sizingH": "fill", "textAlign": "center"})

# 2. Sticky header
frame("home", "Header", {"layout": "horizontal", "gap": 24, "padding": [14, 32, 14, 32],
      "fill": "#FFFFFF", "sizingH": "fill", "sizingV": "hug", "crossAlign": "center"}, as_name="hdr")
rect("hdr", "Logo mark", {"fill": "#1B5E3B", "cornerRadius": 10}, width=40, height=40)
text("hdr", "Wordmark", "Adom.", {"fontSize": 24, "fontFamily": "Syne", "fontStyle": "Extra Bold",
     "fill": "#1C1A17", "sizingH": "hug"})
for label in ["New In", "Women", "Men", "Collections", "Fabrics", "Sale"]:
    text("hdr", "nav-" + label, label, {"fontSize": 15, "fontFamily": "Manrope",
         "fontStyle": "Semi Bold", "fill": "#1C1A17", "sizingH": "hug"})
frame("hdr", "Search", {"layout": "horizontal", "padding": [10, 16, 10, 16],
      "cornerRadius": 999, "fill": "#FAF7F2", "sizingH": "fill", "sizingV": "hug"}, as_name="search")
text("search", "search-ph", "Search dresses, Kente, smocks…",
     {"fontSize": 14, "fontFamily": "Manrope", "fill": "#5F594F", "sizingH": "fill"})
text("hdr", "Account", "Account", {"fontSize": 15, "fontFamily": "Manrope", "fontStyle": "Semi Bold", "fill": "#1C1A17"})
frame("hdr", "Bag button", {"layout": "horizontal", "padding": [10, 18, 10, 18],
      "cornerRadius": 999, "fill": "#1B5E3B", "sizingH": "hug", "sizingV": "hug"}, as_name="bag")
text("bag", "bag-label", "Bag · 2", {"fontSize": 15, "fontFamily": "Manrope",
     "fontStyle": "Bold", "fill": "#FFFFFF"})

# 3. Hero — full-bleed photo + overlay copy (absolute children on a fixed frame)
frame("home", "Hero", {"fill": "#082A17", "sizingH": "fill", "sizingV": "fixed"},
      as_name="hero", width=1440, height=560)
img("hero", "Hero photo", f"{PH}/10698019-w1600.jpg", 1440, 2160, x=0, y=-200)
rect("hero", "Hero scrim", {"fill": "#082A17", "opacity": 0.55}, width=1440, height=560)
frame("hero", "Hero copy", {"layout": "vertical", "gap": 14, "sizingH": "fixed",
      "sizingV": "hug", "fill": "none"}, as_name="herocopy", width=560, height=0, x=64, y=110)
text("herocopy", "Hero eyebrow", "ACCRA · MADE IN AFRICA",
     {"fontSize": 13, "fontFamily": "Manrope", "fontStyle": "Extra Bold", "fill": "#C9A227",
      "letterSpacing": "8%", "sizingH": "fill"})
text("herocopy", "Hero headline", "Wear Africa.\nMade in Accra.",
     {"fontSize": 64, "fontFamily": "Syne", "fontStyle": "Extra Bold", "fill": "#FFFFFF",
      "lineHeight": "105%", "sizingH": "fill"})
text("herocopy", "Hero sub", "Ankara dresses, handwoven Kente and northern smocks — made by Ghanaian creators, priced in cedis, delivered today.",
     {"fontSize": 17, "fontFamily": "Manrope", "fill": "#E7DFD3", "lineHeight": "150%", "sizingH": "fill"})
frame("herocopy", "Shop Now button", {"layout": "horizontal", "padding": [14, 28, 14, 28],
      "cornerRadius": 10, "fill": "#1B5E3B", "sizingH": "hug", "sizingV": "hug"}, as_name="shopnow")
text("shopnow", "Shop Now", "Shop Now", {"fontSize": 16, "fontFamily": "Manrope",
     "fontStyle": "Bold", "fill": "#FFFFFF"})
text("herocopy", "Press logos", "AFRIKREA   ·   GHANA FASHION WEEK   ·   ACCRA STYLE GUIDE   ·   THE ANKARA EDIT   ·   MADE IN GHANA",
     {"fontSize": 12, "fontFamily": "Manrope", "fontStyle": "Bold", "fill": "#FFFFFF",
      "letterSpacing": "6%", "sizingH": "fill"})

# 4. Category tiles (7) — real first-product photos
frame("home", "Collections", {"layout": "vertical", "gap": 16, "padding": [48, 32, 8, 32],
      "fill": "#FFFFFF", "sizingH": "fill", "sizingV": "hug"}, as_name="cats")
text("cats", "Collections heading", "Shop by collection",
     {"fontSize": 28, "fontFamily": "Syne", "fontStyle": "Bold", "fill": "#1C1A17", "sizingH": "fill"})
frame("cats", "Tile row", {"layout": "horizontal", "gap": 12, "sizingH": "fill", "sizingV": "hug"}, as_name="tilerow")
TILES = [("Ankara dresses", "32652524"), ("Kente", "36773397"), ("Smocks", "9310866"),
         ("Fabrics", "18478161"), ("Headwraps", "34584329"), ("Men's wear", "40624656"),
         ("Accessories", "29359860")]
for label, pid in TILES:
    key = "tile-" + pid
    frame("tilerow", "Tile " + label, {"layout": "vertical", "gap": 0, "cornerRadius": 16,
          "fill": "#FAF7F2", "padding": [0, 12, 12, 12], "sizingH": "fill", "sizingV": "hug"}, as_name=key)
    img(key, "Tile photo " + label, f"{PH}/{pid}.jpg", 180, 150)
    text(key, "Tile label " + label, label, {"fontSize": 14, "fontFamily": "Manrope",
         "fontStyle": "Bold", "fill": "#1C1A17", "sizingH": "fill"})

# 5. Trending Now — 8 product cards
frame("home", "Trending", {"layout": "vertical", "gap": 16, "padding": [40, 32, 8, 32],
      "fill": "#FFFFFF", "sizingH": "fill", "sizingV": "hug"}, as_name="trend")
text("trend", "Trending heading", "Trending now",
     {"fontSize": 28, "fontFamily": "Syne", "fontStyle": "Bold", "fill": "#1C1A17", "sizingH": "fill"})
PRODUCTS = [
    ("Ankara Midi Dress", "Ama Serwaa", "GH₵280", "32652524"),
    ("Kente Cloth — 6 Yards", "Bonwire Weavers", "GH₵650", "36773397"),
    ("Leather Tote Bag", "Abena Osei Leatherworks", "GH₵320", "29359860"),
    ("Men's African Print Shirt", "Kofi Mensah", "GH₵180", "34612319"),
    ("Beaded Necklace Set", "Krobo Bead Makers", "GH₵95", "7862219"),
    ("Smock (Fugu)", "Alhassan Idrisu", "GH₵450", "9310866"),
    ("Ankara Wrap Dress — Red/Gold", "Ama Serwaa", "GH₵295", "17273203"),
    ("Men's Agbada — Green Cotton", "Kwame Boateng", "GH₵520", "40624656"),
]
for row in range(2):
    frame("trend", f"Product row {row+1}", {"layout": "horizontal", "gap": 16,
          "sizingH": "fill", "sizingV": "hug"}, as_name=f"prow{row}")
    for i, (name, creator, price, pid) in enumerate(PRODUCTS[row*4:(row+1)*4]):
        key = f"card-{row}-{i}"
        frame(f"prow{row}", "Card " + name, {"layout": "vertical", "gap": 6,
              "cornerRadius": 16, "fill": "#FFFFFF", "sizingH": "fill", "sizingV": "hug"}, as_name=key)
        img(key, "Photo " + name, f"{PH}/{pid}.jpg", 320, 340)
        text(key, "Name " + name, name, {"fontSize": 16, "fontFamily": "Manrope",
             "fontStyle": "Bold", "fill": "#1C1A17", "sizingH": "fill", "lineHeight": "130%"})
        text(key, "Creator " + name, "by " + creator, {"fontSize": 13, "fontFamily": "Manrope",
             "fill": "#5F594F", "sizingH": "fill"})
        text(key, "Price " + name, price, {"fontSize": 17, "fontFamily": "Manrope",
             "fontStyle": "Extra Bold", "fill": "#1B5E3B", "sizingH": "fill"})

# 6. Creator story — DEFECT FIX: explicit 560px text column, sizingH fill, wrapped
frame("home", "Creator story", {"layout": "horizontal", "gap": 48, "padding": [56, 64, 56, 64],
      "fill": "#FAF7F2", "sizingH": "fill", "sizingV": "hug", "crossAlign": "center"}, as_name="story")
img("story", "Story photo", f"{PH}/38012587.jpg", 620, 460)
frame("story", "Story copy", {"layout": "vertical", "gap": 12, "sizingH": "fixed",
      "sizingV": "hug", "fill": "none"}, as_name="storycopy", width=560)
text("storycopy", "Story eyebrow", "MEET THE AFRICAN CREATORS BEHIND EVERY PIECE",
     {"fontSize": 13, "fontFamily": "Manrope", "fontStyle": "Extra Bold", "fill": "#1B5E3B",
      "letterSpacing": "7%", "sizingH": "fill", "lineHeight": "140%"})
text("storycopy", "Story heading", "Made in Africa, by the people who wear it.",
     {"fontSize": 34, "fontFamily": "Syne", "fontStyle": "Bold", "fill": "#1C1A17",
      "lineHeight": "115%", "sizingH": "fill"})
text("storycopy", "Story paragraph", "Every piece is made by a Ghanaian creator — weavers in Bonwire, tailors in Osu, bead makers in Krobo. When you buy, the creator is named on the piece and paid fairly.",
     {"fontSize": 16, "fontFamily": "Manrope", "fill": "#5F594F",
      "lineHeight": "155%", "sizingH": "fill"})
text("storycopy", "Story bullets", "✓ 20 creators — named on every product page\n✓ Handwoven Kente from Bonwire, woven to order\n✓ Made in Accra — dresses cut and sewn in Osu",
     {"fontSize": 15, "fontFamily": "Manrope", "fill": "#1C1A17",
      "lineHeight": "170%", "sizingH": "fill"})

# 7. Lookbook banner
frame("home", "Lookbook", {"fill": "#082A17", "sizingH": "fill", "sizingV": "fixed"},
      as_name="look", width=1440, height=420)
img("look", "Lookbook photo", f"{PH}/39883810.jpg", 1440, 2160, x=0, y=-450)
rect("look", "Lookbook scrim", {"fill": "#082A17", "opacity": 0.5}, width=1440, height=420)
frame("look", "Lookbook copy", {"layout": "vertical", "gap": 10, "sizingH": "fixed",
      "sizingV": "hug", "fill": "none"}, as_name="lookcopy", width=520, height=0, x=64, y=120)
text("lookcopy", "Lookbook eyebrow", "THE ANKARA EDIT",
     {"fontSize": 13, "fontFamily": "Manrope", "fontStyle": "Extra Bold", "fill": "#C9A227",
      "letterSpacing": "8%", "sizingH": "fill"})
text("lookcopy", "Lookbook heading", "Bold prints, easy fits.",
     {"fontSize": 40, "fontFamily": "Syne", "fontStyle": "Bold", "fill": "#FFFFFF", "sizingH": "fill"})
text("lookcopy", "Lookbook sub", "Shop the look for weddings, church and Fridays.",
     {"fontSize": 16, "fontFamily": "Manrope", "fill": "#E7DFD3", "sizingH": "fill"})
frame("lookcopy", "Shop the Look button", {"layout": "horizontal", "padding": [14, 28, 14, 28],
      "cornerRadius": 10, "fill": "#FFFFFF", "sizingH": "hug", "sizingV": "hug"}, as_name="lookbtn")
text("lookbtn", "Shop the Look", "Shop the Look", {"fontSize": 16, "fontFamily": "Manrope",
     "fontStyle": "Bold", "fill": "#0E3B22"})

# 8. Trust strip
frame("home", "Trust strip", {"layout": "horizontal", "gap": 24, "padding": [28, 32, 28, 32],
      "fill": "#FFFFFF", "sizingH": "fill", "sizingV": "hug"}, as_name="trust")
for t in ["★ 4.8 — customer reviews", "Buyer protection on every order",
          "Worldwide delivery from Accra", "Easy returns — 3 days, unused items"]:
    text("trust", "Trust " + t[:12], t, {"fontSize": 15, "fontFamily": "Manrope",
         "fontStyle": "Semi Bold", "fill": "#1C1A17", "sizingH": "fill", "lineHeight": "140%"})

# 9a. Reviews
frame("home", "Reviews", {"layout": "vertical", "gap": 16, "padding": [24, 32, 8, 32],
      "fill": "#FFFFFF", "sizingH": "fill", "sizingV": "hug"}, as_name="revs")
text("revs", "Reviews heading", "What customers say",
     {"fontSize": 28, "fontFamily": "Syne", "fontStyle": "Bold", "fill": "#1C1A17", "sizingH": "fill"})
frame("revs", "Review row", {"layout": "horizontal", "gap": 16, "sizingH": "fill", "sizingV": "hug"}, as_name="revrow")
for name, quote in [("Akosua M.", "“The dress fits exactly like the photo. Wore it to a wedding in Kumasi.”"),
                    ("Kwabena O.", "“Real handwoven Kente, you can feel the difference.”"),
                    ("Yaw D.", "“My Friday shirt now. Breathable, and the print has not faded.”"),
                    ("Adwoa S.", "“Good leather, fits my laptop and lunch.”")]:
    frame("revrow", "Review " + name, {"layout": "vertical", "gap": 8, "padding": [20, 20, 20, 20],
          "cornerRadius": 16, "fill": "#FAF7F2", "sizingH": "fill", "sizingV": "hug"}, as_name="rev-" + name)
    text("rev-" + name, "Quote " + name, quote, {"fontSize": 15, "fontFamily": "Manrope",
         "fill": "#1C1A17", "lineHeight": "150%", "sizingH": "fill"})
    text("rev-" + name, "Reviewer " + name, "★★★★★  " + name, {"fontSize": 13,
         "fontFamily": "Manrope", "fontStyle": "Bold", "fill": "#1B5E3B", "sizingH": "fill"})

# 9b. Shop the Gram
frame("home", "Shop the Gram", {"layout": "vertical", "gap": 16, "padding": [24, 32, 8, 32],
      "fill": "#FFFFFF", "sizingH": "fill", "sizingV": "hug"}, as_name="gram")
text("gram", "Gram heading", "Shop the Gram",
     {"fontSize": 28, "fontFamily": "Syne", "fontStyle": "Bold", "fill": "#1C1A17", "sizingH": "fill"})
frame("gram", "Gram row", {"layout": "horizontal", "gap": 16, "sizingH": "fill", "sizingV": "hug"}, as_name="gramrow")
for pid, label in [("10698019", "Ankara Midi Dress · GH₵280"), ("9310866", "Smock (Fugu) · GH₵450"),
                   ("41057743", "Ankara Maxi Gown · GH₵340"), ("40624656", "Men's Agbada · GH₵520")]:
    frame("gramrow", "Gram " + pid, {"layout": "vertical", "gap": 0, "cornerRadius": 16,
          "fill": "#FAF7F2", "padding": [0, 12, 12, 12], "sizingH": "fill", "sizingV": "hug"}, as_name="gram-" + pid)
    img("gram-" + pid, "Gram photo " + pid, f"{PH}/{pid}.jpg", 320, 320)
    text("gram-" + pid, "Gram label " + pid, label, {"fontSize": 13, "fontFamily": "Manrope",
         "fontStyle": "Bold", "fill": "#1C1A17", "sizingH": "fill"})

# 9c. Newsletter
frame("home", "Newsletter", {"layout": "vertical", "gap": 10, "padding": [56, 32, 56, 32],
      "fill": "#0E3B22", "sizingH": "fill", "sizingV": "hug", "crossAlign": "center"}, as_name="news")
text("news", "Newsletter heading", "Get 10% off your first order",
     {"fontSize": 30, "fontFamily": "Syne", "fontStyle": "Bold", "fill": "#FFFFFF",
      "sizingH": "fill", "textAlign": "center"})
text("news", "Newsletter sub", "Join the list for new drops and restocks. No spam, one email a week.",
     {"fontSize": 15, "fontFamily": "Manrope", "fill": "#E7DFD3", "sizingH": "fill", "textAlign": "center"})
frame("news", "Email field", {"layout": "horizontal", "padding": [12, 20, 12, 20],
      "cornerRadius": 999, "fill": "#FFFFFF", "sizingH": "fixed", "sizingV": "hug"}, as_name="emailf", width=420)
text("emailf", "Email placeholder", "Your email address",
     {"fontSize": 15, "fontFamily": "Manrope", "fill": "#5F594F", "sizingH": "fill"})

# 10. Footer
frame("home", "Footer", {"layout": "vertical", "gap": 24, "padding": [48, 32, 24, 32],
      "fill": "#0E3B22", "sizingH": "fill", "sizingV": "hug"}, as_name="foot")
frame("foot", "Footer columns", {"layout": "horizontal", "gap": 32, "sizingH": "fill", "sizingV": "hug", "fill": "none"}, as_name="footcols")
for col, items in [("Shop", "New In · Women · Men · Fabrics · Sale"),
                   ("Creators", "Sell with us · Become a creator · About Adom Stores"),
                   ("Help", "Track an order · Shipping & delivery · Returns · Contact"),
                   ("About", "Osu, Accra · WhatsApp +233 24 000 0000 · MoMo · Visa · Mastercard")]:
    frame("footcols", "Footer col " + col, {"layout": "vertical", "gap": 8,
          "sizingH": "fill", "sizingV": "hug", "fill": "none"}, as_name="fcol-" + col)
    text("fcol-" + col, "Footer head " + col, col.upper(), {"fontSize": 13, "fontFamily": "Manrope",
         "fontStyle": "Extra Bold", "fill": "#FFFFFF", "letterSpacing": "6%", "sizingH": "fill"})
    text("fcol-" + col, "Footer links " + col, items, {"fontSize": 14, "fontFamily": "Manrope",
         "fill": "#E7DFD3", "lineHeight": "180%", "sizingH": "fill"})
text("foot", "Footer base", "© 2026 Adom Stores — SAMPLE demo shop, Accra. Not a real store.  ·  Pay with MoMo · Visa · Mastercard · Pay on delivery",
     {"fontSize": 13, "fontFamily": "Manrope", "fill": "#B4A894", "sizingH": "fill"})

# ---- Product detail frame ----
frame(None, "Product detail", {"layout": "horizontal", "gap": 40, "padding": [40, 48, 40, 48],
      "fill": "#FFFFFF", "sizingV": "hug"}, as_name="pdp", width=1440)
frame("pdp", "PDP gallery", {"layout": "vertical", "gap": 12, "sizingH": "fixed", "sizingV": "hug"}, as_name="pdpgal", width=620)
img("pdpgal", "PDP main photo", f"{PH}/32652524.jpg", 620, 640)
frame("pdpgal", "PDP thumbs", {"layout": "horizontal", "gap": 10, "sizingH": "fill", "sizingV": "hug"}, as_name="thumbs")
img("thumbs", "PDP thumb 1", f"{PH}/32652524.jpg", 84, 84)
img("thumbs", "PDP thumb 2", f"{PH}/33549285.jpg", 84, 84)
frame("pdp", "PDP buy box", {"layout": "vertical", "gap": 10, "sizingH": "fill", "sizingV": "hug"}, as_name="buybox")
text("buybox", "PDP category", "DRESSES · ANKARA", {"fontSize": 12, "fontFamily": "Manrope",
     "fontStyle": "Bold", "fill": "#5F594F", "letterSpacing": "7%", "sizingH": "fill"})
text("buybox", "PDP name", "Ankara Midi Dress", {"fontSize": 32, "fontFamily": "Syne",
     "fontStyle": "Bold", "fill": "#1C1A17", "sizingH": "fill"})
text("buybox", "PDP creator", "by Ama Serwaa — made in Ghana", {"fontSize": 15, "fontFamily": "Manrope",
     "fill": "#5F594F", "sizingH": "fill"})
text("buybox", "PDP rating", "★★★★★  4.8 (46 reviews)", {"fontSize": 14, "fontFamily": "Manrope",
     "fontStyle": "Bold", "fill": "#1B5E3B", "sizingH": "fill"})
text("buybox", "PDP price", "GH₵280  each", {"fontSize": 28, "fontFamily": "Manrope",
     "fontStyle": "Extra Bold", "fill": "#1C1A17", "sizingH": "fill"})
text("buybox", "PDP sizes", "Size:  S   M   L   XL        Size guide →", {"fontSize": 15,
     "fontFamily": "Manrope", "fill": "#1C1A17", "sizingH": "fill"})
frame("buybox", "Add to bag button", {"layout": "horizontal", "mainAlign": "center",
      "padding": [14, 28, 14, 28], "cornerRadius": 10, "fill": "#1B5E3B", "sizingH": "fill", "sizingV": "hug"}, as_name="addbag")
text("addbag", "Add to bag", "Add to bag — GH₵280", {"fontSize": 16, "fontFamily": "Manrope",
     "fontStyle": "Bold", "fill": "#FFFFFF"})
text("buybox", "PDP accordions", "Details  ·  Fabric & Care  ·  Shipping  ·  Returns",
     {"fontSize": 14, "fontFamily": "Manrope", "fontStyle": "Semi Bold", "fill": "#1C1A17", "sizingH": "fill"})
text("buybox", "PDP delivery", "Delivery: same-day in Accra from GH₵25 · pickup free\nPayment: MoMo or pay on delivery · Returns: 3 days, unused items",
     {"fontSize": 14, "fontFamily": "Manrope", "fill": "#5F594F", "lineHeight": "160%", "sizingH": "fill"})

# ---- Admin dashboard frame ----
frame(None, "Admin dashboard", {"layout": "vertical", "gap": 20, "padding": [40, 48, 40, 48],
      "fill": "#FFFFFF", "sizingV": "hug"}, as_name="admin", width=1440)
text("admin", "Admin title", "Adom Stores — Admin dashboard", {"fontSize": 28, "fontFamily": "Syne",
     "fontStyle": "Bold", "fill": "#1C1A17", "sizingH": "fill"})
text("admin", "Admin login note", "Demo login: demo@adomstores.com / demo123", {"fontSize": 14,
     "fontFamily": "Manrope", "fill": "#5F594F", "sizingH": "fill"})
frame("admin", "KPI row", {"layout": "horizontal", "gap": 16, "sizingH": "fill", "sizingV": "hug"}, as_name="kpis")
for label, value in [("Orders", "0"), ("Revenue", "GH₵0"), ("Products", "20"), ("Customers", "0")]:
    frame("kpis", "KPI " + label, {"layout": "vertical", "gap": 4, "padding": [16, 20, 16, 20],
          "cornerRadius": 16, "fill": "#FAF7F2", "sizingH": "fill", "sizingV": "hug"}, as_name="kpi-" + label)
    text("kpi-" + label, "KPI label " + label, label.upper(), {"fontSize": 12, "fontFamily": "Manrope",
         "fontStyle": "Bold", "fill": "#5F594F", "sizingH": "fill"})
    text("kpi-" + label, "KPI value " + label, value, {"fontSize": 26, "fontFamily": "Manrope",
         "fontStyle": "Extra Bold", "fill": "#1C1A17", "sizingH": "fill"})
text("admin", "Admin table head", "Orders — no orders yet. Orders placed in this demo appear here.",
     {"fontSize": 15, "fontFamily": "Manrope", "fill": "#5F594F", "sizingH": "fill"})
text("admin", "Admin chart", "Revenue by category — Ankara dresses · Kente · Smocks · Fabrics · Accessories",
     {"fontSize": 15, "fontFamily": "Manrope", "fill": "#5F594F", "sizingH": "fill"})

with open(OUT, "w") as f:
    for s in steps:
        f.write(json.dumps(s) + "\n")
print(f"wrote {len(steps)} steps to {OUT}")
