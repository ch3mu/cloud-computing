const express = require('express');
// simple models
const userSchema = new mongoose.Schema({
name: String,
email: { type: String, unique: true },
password: String // NOTE: in real app hash the password
});
const User = mongoose.model('User', userSchema);


const appointmentSchema = new mongoose.Schema({
patientName: String,
patientEmail: String,
doctor: String,
specialization: String,
time: Date,
reason: String,
createdAt: { type: Date, default: Date.now }
});
const Appointment = mongoose.model('Appointment', appointmentSchema);


// routes
app.post('/api/register', async (req, res) => {
try {
const { name, email, password } = req.body;
const user = new User({ name, email, password });
await user.save();
return res.json({ ok: true, userId: user._id });
} catch (err) {
return res.status(400).json({ ok: false, message: err.message });
}
});


app.post('/api/login', async (req, res) => {
try {
const { email, password } = req.body;
const user = await User.findOne({ email, password }); // insecure - demo only
if (!user) return res.status(401).json({ ok: false, message: 'Invalid credentials' });
return res.json({ ok: true, userId: user._id, name: user.name });
} catch (err) {
return res.status(400).json({ ok: false, message: err.message });
}
});


app.post('/api/appointments', async (req, res) => {
try {
const a = new Appointment(req.body);
await a.save();
return res.json({ ok: true, appointment: a });
} catch (err) {
return res.status(400).json({ ok: false, message: err.message });
}
});


app.get('/api/appointments', async (req, res) => {
try {
const list = await Appointment.find().sort({ time: 1 });
return res.json({ ok: true, appointments: list });
} catch (err) {
return res.status(500).json({ ok: false, message: err.message });
}
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
