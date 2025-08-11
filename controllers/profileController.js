const Profile = require("../models/Profile");

// Get My Profile
exports.getMyProfile = async (req, res) => {
    try {
        const profile = await Profile.findOne(); // no auth yet, just first profile
        if (!profile) return res.status(404).json({ message: "No profile found" });
        res.json(profile);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Create Profile
exports.createProfile = async (req, res) => {
    try {
        const newProfile = new Profile(req.body);
        await newProfile.save();
        res.json(newProfile);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Update Profile
exports.updateProfile = async (req, res) => {
    try {
        const updated = await Profile.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
