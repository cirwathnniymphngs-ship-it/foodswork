import React from 'react';

function FoodCard({ food }) {
  return (
    <div className="card h-100 border-0 rounded-4 shadow-sm position-relative overflow-hidden bg-white">
      {food.isBestSeller && (
        <span className="badge bg-danger position-absolute top-0 start-0 m-3 z-1 px-3 py-2 rounded-pill fw-bold shadow-sm">
          ขายดี! 🔥
        </span>
      )}
      
      <img 
        src={food.image} 
        className="card-img-top" 
        alt={food.name} 
        style={{ height: '200px', objectFit: 'cover' }} 
      />
      
      <div className="card-body d-flex flex-column p-4">
        <h5 className="card-title fw-bold text-dark mb-3 fs-5">{food.name}</h5>
        
        <div className="card-text mb-4 flex-grow-1 text-muted fs-6 lh-lg">
          <p className="mb-1">
            <span className="fw-semibold text-secondary">ประเภท:</span> {food.type}
          </p>
          <p className="mb-1">
            <span className="fw-semibold text-secondary">ราคา:</span>{' '}
            <span className="text-primary fw-bold fs-5">{food.price}</span> บาท
          </p>
          <p className="mb-0">
            <span className="fw-semibold text-secondary">รีวิว:</span>{' '}
            <span className="text-warning">★</span> {food.rating}
          </p>
        </div>
        
        <button 
          className="btn btn-primary w-100 py-2.5 rounded-3 fw-bold d-flex align-items-center justify-content-center gap-2 border-0 shadow-sm fs-6 text-white"
          style={{ backgroundColor: '#2980b9' }}
          onClick={() => alert(`คุณได้สั่งซื้อ: ${food.name}`)}
        >
          <span>สั่งเลย</span> 🛒
        </button>
      </div>
    </div>
  );
}

export default FoodCard;