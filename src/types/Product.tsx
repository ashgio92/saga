export type ApiProduct = {
    id: number,
    name: string,
    images: Image[],
    departure: ProductDeparture,
}

export type Product = {
    id: number,
    name: string,
    images: string, // first image
    price: ProductDeparture,
}

type Image = {
    alt: string,
    filename: string
}

type ProductDeparture = {
    groupPrice: Price,
    singlePrice: Price
}

type Price = {
    insurancePrice: number,
    wasPrice: number,
    price: number,
    currencyCode: string
}

export type ApiProductsResponse  = {
    totalPages: string,
    results: ApiProduct[];
}

