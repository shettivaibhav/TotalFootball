import React, { useState, useEffect } from 'react';
import VegData from './Veg.json';
import NonVegData from './NonVeg.json';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const MealTable = ({ mealsData, mealType }) => {
  const allMeals = [
    ...mealsData.breakfast.map(meal => ({ ...meal, mealType: 'Breakfast' })),
    ...mealsData.mid_morning_snack.map(meal => ({ ...meal, mealType: 'Mid-Morning Snack' })),
    ...mealsData.lunch.map(meal => ({ ...meal, mealType: 'Lunch' })),
    ...mealsData.pre_workout_snack.map(meal => ({ ...meal, mealType: 'Pre-Workout Snack' })),
    ...mealsData.post_workout_meal.map(meal => ({ ...meal, mealType: 'Post-Workout Meal' })),
    ...mealsData.dinner.map(meal => ({ ...meal, mealType: 'Dinner' })),
    ...mealsData.night_snack.map(meal => ({ ...meal, mealType: 'Night Snack' }))
  ];

  return (
    <div className="bg-black shadow-lg rounded-lg p-2 w-full sm:max-w-screen-xl">
      <h1 className="text-3xl font-semibold text-center text-white mb-6">{mealType}</h1>
      <div className="overflow-x-auto w-full">
      <Table>
  <TableHeader>
    <TableRow>
      <TableHead className="w-[180px] text-sm text-gray-400">Meal Type</TableHead>
      <TableHead className="w-[400px] text-sm text-gray-400">Food</TableHead>
      <TableHead className="text-sm text-gray-400">Carbs (g)</TableHead>
      <TableHead className="text-sm text-gray-400">Protein (g)</TableHead>
      <TableHead className="text-sm text-gray-400">Fats (g)</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {allMeals.map((meal, index) => (
      <TableRow key={index} className="hover:bg-gray-700 text-white">
        <TableCell className="text-sm">{meal.mealType}</TableCell>
        <TableCell className="text-sm">{meal.food}</TableCell>
        <TableCell className="text-sm">{meal.carbs}</TableCell>
        <TableCell className="text-sm">{meal.protein}</TableCell>
        <TableCell className="text-sm">{meal.fats}</TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>

      </div>
    </div>
  );
};

const Meals = () => {
  const [mealData, setMealData] = useState({
    veg: VegData.veg,
    nonVeg: NonVegData.nonveg
  });

  useEffect(() => {
    console.log(mealData);
  }, [mealData]);

  return (
    <div className="flex flex-wrap justify-center space-x-4">
      <MealTable mealsData={mealData.veg} mealType="Veg🥗" />
      <MealTable mealsData={mealData.nonVeg} mealType="NonVeg🍗" />
    </div>
  );
};

export default Meals;
