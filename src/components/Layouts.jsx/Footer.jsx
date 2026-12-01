const Footer = () => {
  return (
    <footer className="bg-white-700 text-black py-3">
      <div className="container mx-auto px-4">
        <p>&copy; {new Date().getFullYear()} My App. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;