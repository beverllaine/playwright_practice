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
    readonly firstProduct: Locator;
    readonly dropdownAddToCartButton1: Locator;
    readonly secondProduct: Locator;
    readonly dropdownAddToCartButton2: Locator;
    readonly continueShoppingButton: Locator;
    readonly viewCartButton: Locator;
    readonly productQuantity: Locator;
    readonly productDetailAddToCartButton: Locator;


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
        this.closeAd = page.locator('iframe[name="aswift_3"]').contentFrame().getByRole('button', { name: 'Close ad' });
        this.searchBox = page.locator("xpath=//*[@id='search_product']");
        this.searchButton = page.locator("//*[@id='submit_search']");
        this.resultProductName = page.locator("(//*[@class='single-products']//p)[1]");
        this.resultProductPrice = page.locator("(//*[@class='single-products']//h2)[1]");

        this.firstProduct = page.locator("xpath=(//*[@class='single-products'])[1]");
        this.dropdownAddToCartButton1 = page.locator("xpath=(//*[@class='single-products']//a)[2]");

        this.secondProduct = page.locator("xpath=(//*[@class='single-products'])[2]");
        this.dropdownAddToCartButton2 = page.locator("xpath=(//*[@class='single-products']//a)[5]");
        this.continueShoppingButton = page.locator("xpath=//*[@id='cartModal']//button[contains(text(), 'Continue Shopping')]");
        this.viewCartButton = page.locator("xpath=//*[@id='cartModal']//u[contains(text(), 'View Cart')]");
        this.productQuantity = page.locator('#quantity');
        this.productDetailAddToCartButton = page.locator('button.cart');

    }

    async verifyProductsPage() {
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
        await expect(this.page).toHaveURL(/\/product_details\/\d+$/);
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
        if (await this.closeAd.isVisible()) {
            await this.closeAd.click();
        }
    }
    async searchProduct(name: string) {
        await this.searchBox.fill(name);
        await this.searchButton.click();
    }
    async verifySingleProductResult(name: string, price: string) {
        await expect(this.resultProductName).toContainText(name);
        await expect(this.resultProductPrice).toContainText(price);
    }
    async addFirstProductToCart(){
        await this.firstProduct.hover();
        await expect(this.dropdownAddToCartButton1).toBeVisible();

        await this.dropdownAddToCartButton1.click();

        await expect(this.continueShoppingButton).toBeVisible();
        await expect(this.viewCartButton).toBeVisible();
        await this.continueShoppingButton.click();
        await expect(this.viewCartButton).toBeHidden();
    }
    async addSecondProductToCart(){
        await this.secondProduct.hover();
        await expect(this.dropdownAddToCartButton2).toBeVisible();

        await this.dropdownAddToCartButton2.click();
        
        await expect(this.continueShoppingButton).toBeVisible();
        await expect(this.viewCartButton).toBeVisible();
        await this.viewCartButton.click();
    }

    async setProductQuantity(quantity: string) {
        await this.productQuantity.fill(quantity);
    }
    async addProductToCartFromDetails() {
        await this.productDetailAddToCartButton.click();
        await expect(this.viewCartButton).toBeVisible();
    }
    async clickViewCartButton() {
        await this.viewCartButton.click();
    }

}