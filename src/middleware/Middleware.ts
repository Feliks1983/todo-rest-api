export default function middleware(req, res, next) {
  if (req.valid) {
    return next();
  }
  res.send("Invalid Request");
}
