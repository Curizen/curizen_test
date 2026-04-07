exports.getHomePage = (req, res) => {
    res.render('home', { 
        title: 'Curizen | Agentic AI & Digital Transformation', 
        description: 'Curizen delivers the dream of perfect service through self-organizing autonomous AI agents.' 
    });
};

exports.getAboutPage = (req, res) => {
    res.render('about', { 
        title: 'About Us | Our Story', 
        description: 'Learn more about our mission to deliver top-tier digital experiences.' 
    });
};

exports.getServicesPage = (req, res) => {
    res.render('services', { 
        title: 'Our Services | Expert Web Dev', 
        description: 'From Full-stack development to Agentic AI solutions and UI/UX design.' 
    });
};

exports.getContactPage = (req, res) => {
    res.render('contact', { 
        title: 'Contact Us | Get in Touch', 
        description: 'Ready to start your project? Contact us today for a professional consultation.' 
    });
};