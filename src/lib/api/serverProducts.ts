"use server"

import { apiClient } from "./server";

export async function getServerCategories() {
  try {
    const responce = await apiClient("allCategories", "GET")
    return responce
  } catch (error) {
    console.error("Fetch error categories: ", error);
    return [];
  }
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function getServerProducts(page: number, limit: number, categories?: string[], productName?: string) {
  try {
    const queryParams = {
      page: page,
      limit: limit,
      categoriesNames: categories
    }
    const responce = await apiClient('allProducts', 'GET', queryParams)
    return responce
  } catch (error) {
    console.error("Fetch error products: ", error);
    return [];
  }
}

export async function getServerProductById(id: number) {
  try {
    const responce = await apiClient('productById/:id', 'GET', undefined, { id: id })
    return responce
  } catch (error) {
    console.error("Fetch error product by id: ", error);
    return {}
  }
}

export async function getServerCheapAndTopProducts(limit:number) {
  try {
    const queryParams = {
      limit: limit
    }
    const responce = await apiClient('cheapAndTopProducts', 'GET', queryParams)
    return responce
  } catch(err) {
    console.error('GET cheap and top products error: ', err)
    return {}
  }
}

export async function getServerSearchProducts(page: number, limit: number, category?: string[], productName?: string) {
  try {
    const queryParams = {
      page: page,
      limit: limit,
      productName: productName
    }
    const responce = await apiClient('searchProduct', 'GET', queryParams)
    return responce
  } catch (err) {
    console.error('GET search product error: ', err)
    return {}
  }
}

export async function postServerProduct(body) {
  try {
    const responce = await apiClient('allProduct', 'POST', {}, {}, body)
    return responce
  } catch(err) {
    console.error('POST product error: ', err)
    return {}
  }
}
