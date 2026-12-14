import * as carsxe from "carsxe-api";

const CarsXE = new carsxe.CarsXE(process.env.CARS_XE_API_KEY!);

export default CarsXE;
