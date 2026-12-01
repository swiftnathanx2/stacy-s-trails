// Product rows. Shaped like future PostgreSQL rows so a real database can replace this later.
// mk() fills in the fields that are the same for every product (lengths, densities, cap sizes).
const mk = (id, name, category, texture, lace, basePrice, rating, reviews, img, z, x, y, tag) => ({
  id, name, category, texture, lace, basePrice, rating, reviews,
  lengths: [12, 16, 20, 24, 28, 30],
  densities: [150, 180, 250],
  capSizes: ['S', 'M', 'L'],
  img, z, x, y, tag,
})

export const PRODUCTS = [
  mk('p1', 'Berlin Silk Bone Straight', 'Wigs', 'Bone Straight', 'HD Lace', 220000, 4.9, 128, 'hero', 150, 60, 25, 'Signature'),
  mk('p2', 'Munich Chestnut Body Wave', 'Wigs', 'Body Wave', 'HD Lace', 240000, 5.0, 76, 'wig', 120, 50, 30, 'New'),
  mk('p3', 'Rhine Black Body Wave Frontal', 'Wigs', 'Body Wave', 'HD Lace', 230000, 4.9, 94, 'k1', 100, 50, 30, 'Bestseller'),
  mk('p4', 'Hamburg Glam Body Wave', 'Wigs', 'Body Wave', 'HD Lace', 250000, 4.8, 61, 'k5', 100, 50, 40, 'New'),
  mk('p5', 'Bamberg Blunt Bob Wig', 'Wigs', 'Bone Straight', 'Swiss Lace', 150000, 4.8, 88, 'k4', 100, 50, 30, ''),
  mk('p6', 'Dresden Side-Part Bob', 'Wigs', 'Bone Straight', 'HD Lace', 165000, 4.9, 117, 'k11', 100, 50, 40, 'Bestseller'),
  mk('p7', 'Rosewood Red Straight Frontal', 'Wigs', 'Bone Straight', 'HD Lace', 260000, 4.7, 53, 'k6', 100, 50, 30, ''),
  mk('p8', 'Bordeaux Curl Frontal Wig', 'Wigs', 'Kinky Curly', 'HD Lace', 255000, 4.8, 72, 'k9', 100, 50, 30, 'New'),
  mk('p9', 'Alpine Breathable Mesh Wig', 'Mesh', 'Body Wave', 'Breathable German Mesh', 200000, 4.9, 142, 'k3', 100, 50, 30, 'Bestseller'),
  mk('p10', 'Weimar Mesh Cap Unit', 'Mesh', 'Bone Straight', 'Breathable German Mesh', 185000, 4.8, 59, 'hero', 230, 70, 15, ''),
  mk('p11', 'Stuttgart Curly Bundle', 'Hair Extensions', 'Kinky Curly', 'Swiss Lace', 95000, 4.8, 203, 'k2', 100, 50, 40, 'Bestseller'),
  mk('p12', 'Freiburg Ombré Wave Bundles', 'Hair Extensions', 'Body Wave', 'Swiss Lace', 110000, 4.7, 64, 'k7', 100, 50, 40, ''),
  mk('p13', 'Heidelberg Colour Range Wave', 'Hair Extensions', 'Deep Wave', 'HD Lace', 120000, 4.8, 48, 'k8', 100, 50, 40, ''),
  mk('p14', 'Trio Bundle Collection', 'Hair Extensions', 'Deep Wave', 'Swiss Lace', 130000, 4.9, 37, 'k10', 100, 50, 40, 'New'),
]

// The filter chips in the shop sidebar.
export const FILTERS = {
  category: ['Wigs', 'Hair Extensions', 'Mesh'],
  texture: ['Bone Straight', 'Body Wave', 'Deep Wave', 'Kinky Curly'],
  lace: ['HD Lace', 'Swiss Lace', 'Breathable German Mesh'],
  length: [12, 16, 20, 24, 28, 30],
  density: [150, 180, 250],
}
export const FILTER_LABEL = {
  category: 'Category',
  texture: 'Texture',
  lace: 'Lace / mesh type',
  length: 'Length',
  density: 'Density',
}
