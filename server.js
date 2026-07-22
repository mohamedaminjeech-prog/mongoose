require("dotenv").config();

const express = require("express");
const app = express();

const PORT = process.env.PORT;

app.get("/", (req, res) => {
  res.send("server is runnig");
});

app.listen(PORT, (error) => {
  error
    ? console.log("server:", error)
    : console.log(`server is running in http://Localhost:${PORT}`);
});

const connectDB = require("./config/connectDB");
connectDB();

const mongoose = require("mongoose");
const schema = mongoose.Schema;

const personSchema = new schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    age: Number,
    favoriteFoods: { type: [String], default: ["pizza", "burger"] },
  },
  {
    collection: "people",
    timestamps: true,
  },
);

const Person = mongoose.model("Person", personSchema);

const addonePerson = async (onePerson) => {
  try {
    const person = new Person(onePerson);
    const result = await person.save();
    console.log("addonePerson:", result);
  } catch (error) {
    console.log("addonePerson error:", error);
  }
};

const student = {
  name: "amine",
  age: 25,
  favoriteFoods: ["pizza", "burger"],
};
// addonePerson(student);

const addPerson = async (Many) => {
  try {
    await Person.insertMany(Many);
    console.log("addPerson:", Person);
  } catch (error) {
    console.log("addPerson error:", error);
  }
};

const ManyPerson = [
  {
    name: "ahmed",
    age: 25,
    favoriteFoods: ["pizza", "burger"],
  },
  {
    name: "john",
    age: 30,
    favoriteFoods: ["sushi", "tacos"],
  },
];
// addPerson(ManyPerson);

const findPerson = async (name) => {
  try {
    const result = await Person.find();
    console.log("findPerson:", result);
  } catch (error) {
    console.log("findPerson error:", error);
  }
};
// findPerson();

const findPersonByName = async (name) => {
  try {
    const result = await Person.findOne({ name });
    console.log("findPersonByName:", result);
  } catch (error) {
    console.log("findPersonByName error:", error);
  }
};
//  findPersonByName("ahmed");
const findPersonByFavoriteFood = async (food) => {
  try {
    const result = await Person.find({ favoriteFoods: food });
    console.log("findPersonByFavoriteFood:", result);
  } catch (error) {
    console.log("findPersonByFavoriteFood error:", error);
  }
};
// findPersonByFavoriteFood("pizza");

const deletePerson = async (id) => {
  try {
    const deletedPerson = await Person.findByIdAndDelete(id);
    deletedPerson
      ? console.log("deletePerson:", deletedPerson)
      : console.log("No person found with the given ID");
  } catch (error) {
    console.log("deletePerson error:", error);
  }
};

deletePerson();
