import React from 'react';
import Card from '../../components/Card/Card';
import StarRating from '../../components/StarRating/StarRating';
import Button from '../../components/Button/Button';
import './TrendyProductsSection.css'; // Create a CSS file for styling

const TrendyProductsSection = () => {
  const products = [
    { id: 1, name: 'Coquette Puff Sleeve Croptop', price: 15, rating: 4.5, reviews: 34, imageUrl: 'https://www.litlookzstudio.com/cdn/shop/files/Coquette-Puff-Sleeve-Crop-Top.jpg?v=1689078803' },
    { id: 2, name: 'Lace-up Y2k Top', price: 13, rating: 3.8, reviews: 20, imageUrl: 'https://image.made-in-china.com/202f0j00jTNCRckSAEob/Lace-up-Lace-Patchwork-Y2K-Top-Short-Sleeve-Summer-Casual-Cute-Clothes-Vintage-Tank-Tops-Coquette-T-Shirt-Women-Tees.webp' },
    { id: 3, name: 'Coquette Lace-up Top', price: 17, rating: 4.9, reviews: 50, imageUrl: 'https://cdn11.bigcommerce.com/s-c7qlm8a06j/images/stencil/original/products/3012/30724/coquette-aesthetic-lace-up-top_7__64818.1670920620.jpg?c=1' },
    { id: 4, name: 'Y2k Smock Top', price: 16, rating: 4.2, reviews: 40, imageUrl: 'https://i.pinimg.com/736x/10/5b/26/105b2613d785c5e61c446eac36f51b07.jpg' },
    { id: 5, name: 'Deeptown Off-shoulder Top', price: 18, rating: 4.0, reviews: 30, imageUrl: 'https://kawaiistop.com/cdn/shop/files/y2k-clubwear-deeptown-sexy-shoulder-mesh-t-shirts-women-see-through-980.webp?v=1759844208' },
    { id: 6, name: 'All-matched long sleeve Top', price: 23, rating: 4.7, reviews: 60, imageUrl: 'https://img.lazcdn.com/g/p/ad031d9359befab2c262b69d69b6ae5a.jpg_720x720q80.jpg' },
    { id: 7, name: 'Lewkin Top', price: 21, rating: 3.5, reviews: 15, imageUrl: 'https://lewkin.com/cdn/shop/collections/page_category_coquette.jpg?crop=center&height=500&v=1703763172&width=600' },
    { id: 8, name: 'Corset Top', price: 25, rating: 4.8, reviews: 70, imageUrl: 'https://m.media-amazon.com/images/I/71hAoX2OxxL._AC_UY1000_.jpg' },
  ];

  return (
    <section className="trendy-products-section">
      <h2 className="section-title">OUR TRENDY PRODUCTS</h2>
      <div className="product-categories">
        <span className="active">ALL</span>
        <span>NEW ARRIVALS</span>
        <span>BEST SELLER</span>
        <span>TOP RATED</span>
      </div>
      <div className="product-grid">
        {products.map(product => (
          <Card key={product.id} className="product-card">
            <img src={product.imageUrl} alt={product.name} className="product-image" />
            <div className="product-info">
              <p className="product-name">{product.name}</p>
              <StarRating rating={product.rating} numReviews={product.reviews} />
              <p className="product-price">${product.price}</p>
            </div>
          </Card>
        ))}
      </div>
      <Button variant="outline">View All Products</Button>
    </section>
  );
};

export default TrendyProductsSection;