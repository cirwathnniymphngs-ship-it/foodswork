import React from 'react';
import foods from './data/foods';
import FoodCard from './components/FoodCard';

function App() {
  return (
    <div style={{ backgroundColor: '#eef2f7', minHeight: '100vh' }} className="py-5">
      <div className="container">
        
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold mb-2" style={{ color: '#2c3e50' }}>
            เมนูอาหารโปรดของฉัน 🍽️
          </h1>
          <p className="lead text-secondary fw-normal">
            รวมเมนูเด็ดที่กินกี่ทีก็ไม่มีเบื่อ
          </p>
          <div className="mx-auto my-3" style={{ width: '60px', height: '4px', backgroundColor: '#3498db', borderRadius: '2px' }}></div>
        </div>
        
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">
          {foods.map((food) => (
            <div className="col" key={food.id}>
              <FoodCard food={food} />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;