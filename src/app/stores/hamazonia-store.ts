import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { IProducto } from '../interfaces/iproducto'
import { computed } from '@angular/core';
type CartState = {
    productos: IProducto[]
};
const initialState: CartState = {
    productos: [],
};

export const HamazoniaStore = signalStore(
    withState(initialState),
    withComputed((store) => ({
        itemsCount: computed(() => store.productos().length),
        totalAmount: computed(() => store.productos().reduce((total, producto) => total + producto.precio, 0))
    })),
    withMethods((store) => ({
        addProducto(producto: IProducto): void {
            patchState(store, {
                productos: [...store.productos(), producto],
            });
        },
    }))
);