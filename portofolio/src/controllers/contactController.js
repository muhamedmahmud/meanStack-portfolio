exports.sendMessage = async (req, res) => {
  const { name, email, message } = req.body;
  // For a real app: save to DB or send email via provider (SendGrid, nodemailer)
  console.log('Contact message', { name, email, message });
  res.json({ success: true, message: 'Message received' });
};
