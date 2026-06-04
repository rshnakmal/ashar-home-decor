INSERT INTO services (title, description, icon, display_order) VALUES
  ('3D Wallpapers', 'Elevate your interiors with depth and texture through our premium 3D wallpaper installations, customized for luxury homes and offices.', 'wallpaper', 1),
  ('LED Sign Boards', 'High-visibility LED signage designed with precision engineering to ensure your brand shines brilliantly day and night.', 'lightbulb', 2),
  ('Backlit Boards', 'Professional backlit displays that provide a sophisticated, glowing aesthetic for retail and commercial environments.', 'light_mode', 3),
  ('Vinyl Stickers', 'High-quality, durable vinyl graphics for advertising, decorative glass film, and versatile surface applications.', 'style', 4),
  ('One Vision Printing', 'Perforated window films that offer privacy and external advertising while maintaining internal visibility and light.', 'filter_none', 5),
  ('Wall Advertising', 'Large-format wall graphics and creative installations that turn blank walls into powerful brand stories.', 'art_track', 6),
  ('Visiting Cards & Brochures', 'Premium print collateral featuring heavy paper stocks, tactile finishes, and sophisticated graphic design.', 'business_center', 7),
  ('Roof/Ceiling Designs', 'Architectural ceiling treatments including gypsum works, false ceilings, and integrated lighting solutions.', 'roofing', 8),
  ('Indoor/Outdoor Advertising', 'Comprehensive advertising media from pylon signs and hoardings to internal promotional displays.', 'campaign', 9);

INSERT INTO categories (slug, name, display_order) VALUES
  ('3d-wallpapers', '3D Wallpapers', 1),
  ('led-signage', 'LED Signage', 2),
  ('wall-advertising', 'Wall Advertising', 3),
  ('ceiling-designs', 'Ceiling Designs', 4);

INSERT INTO portfolio (title, image_url, category, label, display_order) VALUES
  ('Premium 3D Interior', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwVTRt1XP23Tv78IpR3a-QylgbY_acEdw5k9lE3QRq0SWMhhESpjFYwWn8KXhR0AEqsM4Z9XnzHA_kn81ORcoH9q1ZCIBdL4A7iXpp8vCIwQuTAhE22vG4G_MEZK-6up2uXVAhPZxBydNTYhu8iSccYWNdI0AHf7lVYkhuT05I9e8no8epvxUxFb8OCI78TFkyhr8rq46vxfK6_5IykNNOm_n4JZ59abg89se1hkAOYfCuUk2PXIOeDCn4t7_08aBvqxPoG9IyB3I', '3d-wallpapers', '3D Wallpapers', 1),
  ('Workshop Materials', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAaFD8RebUjM-J16wzlK9RCXuxTQF2sWDSTBXYWGYYelZ6_iqefqYFoLqYMFn0_OdvhkIdgDj_oVzOHgL7murpddUJ5XCjdHcFhlsjkDfXjxaseLS7KPeuMMqjYh-HJf_dYzkwyPBOLySAhnkDr3HyqgWy3a9Zra3O-lO0Y75fHNaQ63ihgmGWJeJDDkVCjd8b3D1S3RFH32QdiNus4YqOJx-F78ztGt17p0h2SVs8vUwFWgnzQE-_IfLYU84h04yyOUONagfqshgY', 'wall-advertising', 'Wall Advertising', 2),
  ('Luxury Interior Design', 'https://lh3.googleusercontent.com/aida-public/AB6AXuATDRb3IM4hycVWG49MAaTmwENddEp3_u6-66Njhin57RSb2snRYDyVTzihs1UTMwieDwHIvX5SBQQxSCN8Xlhgg2Ixe2LFvaz0bFYFTBxMJPcRZFvywVv0rnaSq65Mw2BqTF9fFpxdPyTmZZlUkYrTJP7wUMdM09-2MZlMWEyhraKVCAJg0ic5DqCpLR4Kkz0WoAH-1r0v5Z1eTBUsyvqSZZ7yJ-0fsj__-3rG0aBeX0HT7gxpnY-08rYE7NWMAvHirjDSzZ3GiiE', 'ceiling-designs', 'Ceiling Designs', 3);
