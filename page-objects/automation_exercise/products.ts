import { expect, Page, Locator } from '@playwright/test';

export class ProductsPage {
    readonly page: Page;
    readonly productSaleImage: Locator;
    readonly productAllItems: Locator;
    readonly selectItem: Locator;
    readonly productInfo: Locator;
    readonly productName: Locator;
    readonly productCategory: Locator;
    readonly productPrice: Locator;
    readonly productAvailability: Locator;
    readonly productCondition: Locator;
    readonly productBrand: Locator;
    readonly closeAd: Locator;
    readonly searchBox: Locator;
    readonly searchButton: Locator;
    readonly resultProductName: Locator;
    readonly resultProductPrice: Locator;


    constructor(page: Page) {
        this.page = page;
        this.productSaleImage = page.locator('img#sale_image');
        this.productAllItems = page.locator('div.col-sm-9.padding-right');
        this.selectItem = page.locator("xpath=(//*[@class='col-sm-4'])[11]//child::div[@class='choose']")
        this.productInfo = page.locator('div.product-information');
        this.productName = page.locator("xpath=//*[@class='product-information']/h2");
        this.productCategory = page.locator("xpath=(//*[@class='product-information']/p)[1]");
        this.productPrice = page.locator("xpath=(//*[@class='product-information']//span)[2]");
        this.productAvailability = page.locator("xpath=(//*[@class='product-information']//p)[2]");
        this.productCondition = page.locator("xpath=(//*[@class='product-information']//p)[3]");
        this.productBrand = page.locator("xpath=(//*[@class='product-information']//p)[4]");
        this.closeAd= page.locator('iframe[name="aswift_3"]').contentFrame().getByRole('button', { name: 'Close ad' });
        this.searchBox = page.locator("xpath=//*[@id='search_product']");
        this.searchButton = page.locator("//*[@id='submit_search']");
        this.resultProductName = page.locator("(//*[@class='single-products']//p)[1]");
        this.resultProductPrice = page.locator("(//*[@class='single-products']//h2)[1]");

    }

    async verifyProductsPage() {
        this.closeRandomAds();
        const productElements = [this.productSaleImage, this.productAllItems, this.selectItem, this.searchBox];
        for (const item of productElements) {
            await expect(item).toBeVisible();
        }
        await expect(this.page).toHaveURL(/\/products/);
    }

    async selectProductItem() {
        await this.selectItem.click();
    }
    async verifyProductDetailsPage() {
        await expect(this.page).toHaveURL(/\/product_details\/12$/);
    }
    async verifyProductInformation(name: string, category: string, price: string, availability: string, condition: string, brand: string) {
        await expect(this.productName).toContainText(name);
        await expect(this.productCategory).toContainText(category);
        await expect(this.productPrice).toContainText(price);
        await expect(this.productAvailability).toContainText(availability);
        await expect(this.productCondition).toContainText(condition);
        await expect(this.productBrand).toContainText(brand);
    }
    async closeRandomAds() {
        if(await this.closeAd.isVisible()){
            await this.closeAd.click();
        }
    }
    async searchProduct(name: string){
        await this.searchBox.fill(name);
        await this.searchButton.click();
    }
    async verifySingleProductResult(name: string , price: string){
        await expect(this.resultProductName).toContainText(name);
        await expect(this.resultProductPrice).toContainText(price);
    }

}