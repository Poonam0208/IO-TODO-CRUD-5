import { Inject, Injectable } from "@angular/core";


@Injectable({
    providedIn : 'root'
})

export class UuidServices{
    uuid() : string{
        return Date.now().toString();
    }
}