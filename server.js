require("dotenv").config();
const mongoose = require("mongoose");

// Connexion à MongoDB Atlas
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Vérification
mongoose.connection.once("open", () => {
  console.log("MongoDB connecté !");
});
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  age: Number,

  favoriteFoods: [String],
});

const Person = mongoose.model("Person", personSchema);
const createAndSavePerson = (done) => {

  const person = new Person({
    name: "Adama",
    age: 27,
    favoriteFoods: ["Thieb", "Pizza"],
  });

  person.save((err, data) => {

    if (err) return done(err);

    done(null, data);
  });
};
const createManyPeople = (arrayOfPeople, done) => {

  Person.create(arrayOfPeople, (err, data) => {

    if (err) return done(err);

    done(null, data);
  });
};
const findPeopleByName = (personName, done) => {

  Person.find(
    { name: personName },
    (err, data) => {

      if (err) return done(err);

      done(null, data);
    }
  );
};
const findOneByFood = (food, done) => {

  Person.findOne(
    { favoriteFoods: food },
    (err, data) => {

      if (err) return done(err);

      done(null, data);
    }
  );
};
const findPersonById = (personId, done) => {

  Person.findById(
    personId,
    (err, data) => {

      if (err) return done(err);

      done(null, data);
    }
  );
};
const findEditThenSave = (personId, done) => {

  Person.findById(personId, (err, person) => {

    if (err) return done(err);

    person.favoriteFoods.push("hamburger");

    person.save((err, updatedPerson) => {

      if (err) return done(err);

      done(null, updatedPerson);
    });
  });
};
const updatePerson = (personName, done) => {

  Person.findOneAndUpdate(
    { name: personName },

    { age: 20 },

    { new: true },

    (err, updatedPerson) => {

      if (err) return done(err);

      done(null, updatedPerson);
    }
  );
};
const removeById = (personId, done) => {

  Person.findByIdAndRemove(
    personId,
    (err, removedPerson) => {

      if (err) return done(err);

      done(null, removedPerson);
    }
  );
};
const removeManyPeople = (done) => {

  Person.remove(
    { name: "Mary" },
    (err, result) => {

      if (err) return done(err);

      done(null, result);
    }
  );
};
const queryChain = (done) => {

  Person.find({ favoriteFoods: "burritos" })

    .sort({ name: 1 })

    .limit(2)

    .select("-age")

    .exec((err, data) => {

      if (err) return done(err);

      done(null, data);
    });
};
//appel de fonction pour tester 
 createAndSavePerson((err, data) => {
 if (err) console.log(err);
  else console.log(data);
}); 
// ajout temporaire pour verifier la connexion à la base de données
mongoose.connection.on("error", (err) => {
  console.log("Erreur MongoDB :", err);
});
module.exports = Person;
