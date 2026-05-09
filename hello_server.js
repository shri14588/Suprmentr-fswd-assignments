const http = require("http");

const PORT = 3000;

const routes = {
    "/": { status: 200, body: { message: "Welcome to the Home Page!", path: "/" } },
    "/about": { status: 200, body: { message: "About Us - We build amazing web applications", path: "/about" } },
    "/contact": { status: 200, body: { message: "Contact us at hello@server.com", phone: "+1-555-0123", path: "/contact" } },
    "/services": { status: 200, body: { message: "Our Services", services: ["Web Development", "API Design", "Cloud Solutions"], path: "/services" } },
    "/health": { status: 200, body: { status: "OK", uptime: process.uptime(), timestamp: new Date().toISOString() } }
};

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.setHeader("X-Powered-By", "HelloServer");

    const route = routes[req.url];

    if (route) {
        res.writeHead(route.status);
        res.end(JSON.stringify(route.body, null, 2));
    } else {
        res.writeHead(404);
        res.end(JSON.stringify({
            error: "Not Found",
            message: `Route '${req.url}' does not exist`,
            availableRoutes: Object.keys(routes)
        }, null, 2));
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log("Available routes:");
    Object.keys(routes).forEach(route => {
        console.log(`  GET ${route}`);
    });
});
