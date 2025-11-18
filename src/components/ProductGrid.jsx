import React from "react";

const products = [
  {
    id: 1,
    name: "Aglaonema plant",
    price: "Rs. 300/-",
    desc: "Aglaonema is a popular houseplant known for its vibrant foliage and low maintenance requirements.",
    img: "https://img.freepik.com/premium-photo/photo-indoor-plants-chinese-evergreen-aglaonema-white-pot-isolated-white-background_1077802-122584.jpg",
  },
  {
    id: 2,
    name: "Plantain Lilies",
    price: "Rs. 380/-",
    desc: "These shade-loving perennials feature lush, decorative leaves and delicate flowers.",
    img: "https://images.unsplash.com/photo-1592150621744-aca64f48394a?q=80&w=300&h=300",
  },
  {
    id: 3,
    name: "Cactus",
    price: "Rs. 259/-",
    desc: "Low-maintenance desert plants perfect for adding a unique touch to any space.",
    img: "https://images.unsplash.com/photo-1509937528035-ad76254b0356?q=80&w=300&h=300",
  },
  {
    id: 4,
    name: "Swiss cheese Plant",
    price: "Rs. 400/-",
    desc: "Iconic tropical plant with distinctive split leaves that add drama to interiors.",
    img: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=300&h=300",
  },
  {
    id: 5,
    name: "Sansevieria plant",
    price: "Rs. 450/-",
    desc: "Also known as Snake Plant, this hardy succulent purifies air and thrives on neglect.",
    img: "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?q=80&w=300&h=300",
  },
  {
    id: 6,
    name: "Agave plant",
    price: "Rs. 359/-",
    desc: "Striking succulent with architectural rosettes, perfect for modern spaces.",
    img: "agave plant.png",
  },
];

const ProductCard = ({ item }) => {
  return (
    <div className="product-card">
      <div className="product-image">
        <img
          src={item.img}
          alt={item.name}
          className="plant-img"
          loading="lazy"
        />
      </div>
      <div className="product-info">
        <h3 className="product-name">{item.name}</h3>
        <p className="product-desc">{item.desc}</p>
        <div className="product-footer">
          <div className="product-price">{item.price}</div>
          <button className="btn-icon">+</button>
        </div>
      </div>
    </div>
  );
};

const ProductGrid = () => {
  return (
    <div className="product-grid">
      {products.map((p) => (
        <ProductCard key={p.id} item={p} />
      ))}
    </div>
  );
};

export default ProductGrid;
