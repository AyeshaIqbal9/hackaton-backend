const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
    name: String,
    email: String,
    github: String,
    skills: [String],
    projects: [
        {
            title: String,
            description: String,
            link: String
        }
    ]
});

module.exports = mongoose.model("Profile", profileSchema);