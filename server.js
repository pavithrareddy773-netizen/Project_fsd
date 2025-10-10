const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Default route
app.get("/", (req, res) => {
  res.send("🍲 Welcome to the Recipe Finder API!");
});

// Recipe search route
app.get("/recipes/:name", async (req, res) => {
  const recipeName = req.params.name;

  try {
    const response = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${recipeName}`
    );

    const recipes = response.data.meals;

    if (!recipes) {
      return res.status(404).json({ message: "No recipes found!" });
    }

    const formatted = recipes.map((meal) => ({
      id: meal.idMeal,
      name: meal.strMeal,
      category: meal.strCategory,
      area: meal.strArea,
      instructions: meal.strInstructions,
      image: meal.strMealThumb,
      youtube: meal.strYoutube,
    }));

    res.json(formatted);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
