const mongoose = require("mongoose")

const movieSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    language: {
        type: String,
        required: true
    },
    active: {
        type: Boolean,
        default: true
    },
    user: {
        type: mongoose.SchemaTypes.ObjectId,
        ref: "user"
    },
    category: {
        type: mongoose.SchemaTypes.ObjectId,
        ref: "category"
    }
}, {
    timestamps: true
})

module.exports = mongoose.model("movie", movieSchema)