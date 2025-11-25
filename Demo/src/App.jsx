import { useState, useEffect } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'

function App() {


  const [categories, setCatategories] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState(null);
  const [meals, setMeals] = useState([]);
  const [selectedMeals, setSelectedMeals] = useState(null);

  const loadCategories = () => {

    fetch('https://www.themealdb.com/api/json/v1/1/categories.php')

      .then((res) => res.json())
      .then((date) => {
        setCatategories(date.categories);
      })
      .catch((error) => {
        console.error("error fetch", error);
      });
  };


  useEffect(() => {

    if (selectedCategories) {
      fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${selectedCategories}`)

        .then((res) => res.json())
        .then((data) => {
          setMeals(data.meals);
        })

        .catch(err => console.error(err));
    }
  }, [selectedCategories]);


  useEffect(() => {

    if (selectedMeals) {
      fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${selectedMeals.idMeal}`)

        .then((res) => res.json())
        .then((data) => {
          setSelectedMeals(data.meals[0]);
        })
        .catch(err => console.error(err));
    }
  }, [selectedMeals?.idMeal]);


  return (
    <>
      <div className='container py-4'>
        <h1>Meal Explorer</h1>

        {!selectedCategories && !selectedMeals && (
          <div className='text-center'>
            <button className='btn btn-primary' onClick={loadCategories}>Load</button>
          </div>
        )}

        {!selectedCategories && categories.length > 0 && (

          <div className='row'>{
            categories.map((cat) => {
              return (
                <div className='col-md-3 col-mb-4' key={cat.idCategory}>
                  <div className="card" style={{ cursor: 'pointer', width: "18rem" }} onClick={() => setSelectedCategories(cat.strCategory)}>
                    <img src={cat.strCategoryThumb} className="card-img-top" alt={cat.strCategory} />
                    <div className="card-body">
                      <h5 className="card-title">{cat.strCategory}</h5>
                    </div>
                  </div>
                </div>
              )
            })
          }</div>
        )}


        {selectedCategories && !selectedMeals && (
          <div className='row'>{
            meals.map((meal) => {
              return (
                <div className='col-md-3 col-mb-4' key={meal.idMeal}>
                  <div className="card" style={{ cursor: 'pointer', width: "18rem" }} onClick={() => setSelectedMeals(meal)}>
                    <h5 className="card-title">{meal.strMeal}</h5>
                    <img src={meal.strMealThumb} className="card-img-top" alt={meal.idMeal} />
                    <div className="card-body">

                    </div>
                  </div>
                </div>
              )
            })
          }</div>
        )}


        {
          selectedMeals && (
            <div><h3>food item : {selectedMeals.strCategory}</h3>
            <h5>Name : {selectedMeals.strMeal}</h5>
            <h5>Country/area : {selectedMeals.strArea}</h5>
             <img src={selectedMeals.strMealThumb} className="rounded mx-auto d-block" alt={selectedMeals.strMeal}></img>
             <p>Discription of cooking : {selectedMeals.strInstructions}</p>
             </div>
          )
        }


      </div>
    </>
  )
}

export default App
