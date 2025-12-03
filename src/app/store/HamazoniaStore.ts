import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { IProducto } from '../interfaces/iproducto'
import { computed } from '@angular/core';
import { withDevtools } from '@angular-architects/ngrx-toolkit';

type HamazoniaState = {
    productos: IProducto[];
};

const initialState: HamazoniaState = {
    productos: [],
};
export const HamazoniaStore = signalStore(
    withDevtools('HamazoniaStore'),
    withState(initialState),
    withComputed((store) => ({
        productosCounter: computed(() => store.productos().length),
        totalAmount: computed(() => store.productos().reduce((total, producto) => total + producto.precio, 0)),
    })),
    withMethods((store) => ({
        addProducto(producto: IProducto): void {
            patchState(store, {
                productos: [...store.productos(), producto],
            });
        },
        deleteProducto(id: number): void {
            patchState(store, {
                productos: store.productos().filter((producto) => producto.id !== id),
            });
        },
        updateProducto(updatedProducto: IProducto): void {
            patchState(store, {
                productos: store.productos().map((producto) =>
                    producto.id === updatedProducto.id ? updatedProducto : producto
                ),
            });
        }
    }))
);
