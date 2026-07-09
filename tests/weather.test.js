const request = require("supertest");
const app = require("../app");

describe("Weather API tests", () => {

    test("GET / should return API status", async () => {
        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe("Weather API is running");
    });


    test("GET /weather should return weather list", async () => {
        const response = await request(app).get("/weather");

        expect(response.statusCode).toBe(200);
        expect(response.body.length).toBeGreaterThan(0);
    });


    test("GET /weather/Belgrade should return city weather", async () => {
        const response = await request(app).get("/weather/Belgrade");

        expect(response.statusCode).toBe(200);
        expect(response.body.city).toBe("Belgrade");
    });


    test("GET /weather/Unknown should return 404", async () => {
        const response = await request(app).get("/weather/Unknown");

        expect(response.statusCode).toBe(404);
    });

});
