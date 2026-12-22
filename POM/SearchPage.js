import { expect } from "@playwright/test";
import { BaseClass } from "../BaseClass/BaseClass.js";

export class SearchPage extends BaseClass {
    constructor(browser, context, page) {
        super(browser, context, page)
        this.userName = "#username_show"
        this.ddlLocation = "#location"
        this.ddNoOfRooms = "#room_nos"
        this.checkInDate = "#datepick_in"
        this.checkOutDate = "#datepick_out"
        this.ddAdultPerRoom = "#adult_room"
        this.btnSearch = "#Submit"
    }

    async searchHotelPage() {
        expect(await this.elementValue(this.userName)).toContain("Hello KaleeswaranKaran")
        console.log("===Search Hotel Page Verified===")
    }

    async searchHotelField(location, noOfRoom, checkInDate, checkOutDate, adultsPerRoom) {
        await this.selectByLabel(this.ddlLocation, location)
        await this.selectByLabel(this.ddNoOfRooms, noOfRoom)
        await this.elementFill(this.checkInDate, checkInDate)
        await this.elementFill(this.checkOutDate, checkOutDate)
        await this.selectByLabel(this.ddAdultPerRoom, adultsPerRoom)
        await this.elementClick(this.btnSearch)
    }
}
