import json, re, os

json_path = os.path.join(os.path.dirname(__file__), 'models_v3.json')
with open(json_path, 'r', encoding='utf-8') as f:
    models = json.load(f)

def clean_price(p):
    p = p.lower().strip()
    if 'chưa' in p or 'liên hệ' in p:
        return 4200000
    m = re.match(r'(\d+)(?:tr(\d+)?)?', p)
    if m:
        trieu = int(m.group(1))
        tram = int(m.group(2)) if m.group(2) else 0
        if tram < 10:
            tram *= 100
        elif tram < 100:
            tram *= 10
        return trieu * 1000000 + tram * 1000
    return 3000000

category_map = {
    1: ('tui-da-hoi', 'Túi Dạ Hội & Cốp Tiệc'),
    2: ('tui-qua-trung', 'Túi Quả Trứng Độc Bản'),
    3: ('tui-da-hoi', 'Túi Dạ Hội & Cốp Tiệc'),
    4: ('tui-thiet-ke', 'Túi Thiết Kế & Hoa Voan'),
    5: ('tui-da-hoi', 'Túi Dạ Hội & Cốp Tiệc'),
    6: ('tui-thiet-ke', 'Túi Thiết Kế & Hoa Voan'),
    7: ('tui-da-hoi', 'Túi Dạ Hội & Cốp Tiệc'),
    8: ('tui-da-hoi', 'Túi Dạ Hội & Cốp Tiệc'),
    9: ('tui-da-hoi', 'Túi Dạ Hội & Cốp Tiệc'),
    10: ('tui-da-hoi', 'Túi Dạ Hội & Cốp Tiệc'),
    11: ('tui-da-hoi', 'Túi Dạ Hội & Cốp Tiệc'),
    12: ('tui-da-hoi', 'Túi Dạ Hội & Cốp Tiệc'),
    13: ('tui-da-cao-cap', 'Túi Xách Da Cao Cấp'),
    14: ('tui-da-cao-cap', 'Túi Xách Da Cao Cấp'),
    15: ('tui-thiet-ke', 'Túi Thiết Kế & Hoa Voan'),
    16: ('tui-da-cao-cap', 'Túi Xách Da Cao Cấp'),
    17: ('tui-da-cao-cap', 'Túi Xách Da Cao Cấp'),
    18: ('tui-da-hoi', 'Túi Dạ Hội & Cốp Tiệc'),
    19: ('tui-da-hoi', 'Túi Dạ Hội & Cốp Tiệc'),
    20: ('tui-da-hoi', 'Túi Dạ Hội & Cốp Tiệc'),
    21: ('tui-da-hoi', 'Túi Dạ Hội & Cốp Tiệc'),
    22: ('tui-da-hoi', 'Túi Dạ Hội & Cốp Tiệc'),
    23: ('tui-da-hoi', 'Túi Dạ Hội & Cốp Tiệc'),
    24: ('tui-thiet-ke', 'Túi Thiết Kế & Hoa Voan'),
    25: ('tui-da-cao-cap', 'Túi Xách Da Cao Cấp'),
    26: ('tui-da-cao-cap', 'Túi Xách Da Cao Cấp'),
    27: ('tui-da-hoi', 'Túi Dạ Hội & Cốp Tiệc'),
    28: ('tui-da-hoi', 'Túi Dạ Hội & Cốp Tiệc'),
    29: ('tui-da-hoi', 'Túi Dạ Hội & Cốp Tiệc'),
}

js_items = []
for m in models:
    mid = m['id']
    price = clean_price(m['price_raw'])
    compare_at = int(price * 1.15)
    
    # parse image numbers
    img_nums = []
    for v in m['variants']:
        match = re.search(r'Ảnh\s+(\d+)', v)
        if match:
            img_nums.append(int(match.group(1)))
    
    # generate image paths
    images = [f'/images/products/tui-v3-{n}.jpg' for n in img_nums]
    primary_img = images[0] if images else f'/images/products/tui-v3-1.jpg'
    
    # clean variant labels
    variants = []
    for v in m['variants']:
        match = re.search(r'\((.+?)\)', v)
        if match:
            variants.append(match.group(1).strip())
        else:
            variants.append(v)
    
    cat_slug, cat_name = category_map.get(mid, ('tui-da-cao-cap', 'Túi Xách Da Cao Cấp'))
    
    # Pure bag name without "Túi {id} – " prefix as requested by user
    title = m['name'].strip().title()
    
    item = {
        'id': mid,
        'name': title,
        'slug': f'tui-{mid}',
        'category': cat_name,
        'category_slug': cat_slug,
        'price': price,
        'regular_price': compare_at,
        'primary_image': primary_img,
        'images': images,
        'variants': variants,
        'collection': 'Bộ Sưu Tập Thúy Shop Luxury',
        'badge': 'BEST SELLER' if mid in [1, 2, 8, 11, 22] else ('HOT DEAL' if mid in [4, 6, 16, 29] else 'LUXURY'),
        'short_description': f"Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với {len(variants)} tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
        'description': f"Sản phẩm {m['name'].title()}. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
        'is_featured': 1,
        'in_stock': 1,
        'allow_embroidery': 1
    }
    js_items.append(item)

print('Generated JS items:', len(js_items))

seed_content = '''// Seed script for Thuy Shop 29 Bag Models (Exact sequential order from v3 docx)
const db = require("./db");

const products = ''' + json.dumps(js_items, ensure_ascii=False, indent=2) + ''';

function seed() {
  console.log("Seeding 29 bag models in exact sequential order 1 -> 29...");
  
  // Clear existing products
  db.prepare("DELETE FROM products").run();
  
  const insert = db.prepare(`
    INSERT INTO products (
      id, name, slug, category, category_slug, price, regular_price,
      primary_image, images, collection, badge, short_description, description,
      is_featured, in_stock, allow_embroidery
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?, ?,
      ?, ?, ?
    )
  `);
  
  db.exec("BEGIN TRANSACTION");
  try {
    for (const p of products) {
      insert.run(
        p.id,
        p.name,
        p.slug,
        p.category,
        p.category_slug,
        p.price,
        p.regular_price,
        p.primary_image,
        JSON.stringify(p.images),
        p.collection,
        p.badge,
        p.short_description,
        p.description,
        p.is_featured,
        p.in_stock,
        p.allow_embroidery
      );
    }
    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }
  console.log(`Successfully seeded ${products.length} products in order 1 -> 29!`);
}

seed();
'''

with open('backend/src/seed_v3_products.js', 'w', encoding='utf-8') as f:
    f.write(seed_content)

print('Wrote backend/src/seed_v3_products.js successfully!')
