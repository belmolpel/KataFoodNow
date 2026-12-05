import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonList, IonSearchbar, IonLabel, IonToggle, IonCardHeader, IonCardTitle, IonCardContent, IonCard, IonCardSubtitle, IonIcon, IonChip, IonGrid, IonRow, IonCol } from '@ionic/angular';
import { MenuService } from '../../services/menu.service';
import { Restaurant } from '../../models/restaurant.model';
import { FormsModule } from '@angular/forms';
import { ThemeService } from '../../services/theme.service';
import { bicycleOutline, locateOutline, locationOutline, starOutline, timeOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';
import { Router } from '@angular/router';

// KATA · Dimecres 25/11 (consulta la fitxa de la sessió)
//
// 1. Injecta el MenuService i guarda els restaurants en una propietat (restaurants).
// 2. Mostra'ls a la plantilla amb @for dins d'una ion-list
//    (name, cuisine, rating, deliveryTime i deliveryFee).
// 3. Mostra quants restaurants hi ha: «6 restaurants».
// 4. Afig una ion-searchbar amb [(ngModel)]="searchTerm" que filtre per nom o per cuina.
//    Recorda: [(ngModel)] necessita FormsModule als imports del component.
// 5. Si cap restaurant coincideix, mostra un missatge amb @if / @else.
//
// No toques el MenuService: la pàgina només el fa servir.

@Component({
  selector: 'app-home',
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonList, IonSearchbar, FormsModule, IonLabel, IonToggle, IonCardHeader, IonCardTitle, IonCardContent, IonCard, IonCardSubtitle, IonIcon, IonChip, IonGrid, IonRow, IonCol],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export class HomePage{

  constructor(private menuService: MenuService, private readonly themeService:ThemeService,private router: Router) {

  addIcons({starOutline, timeOutline, bicycleOutline,locationOutline})
  

  this.loadRestaurants()
  }

  searchQuery = '';

  results: Restaurant[]=[];
  restaurants: Restaurant[] = [];

loadRestaurants(): void {
this.restaurants = this.menuService.getRestaurants();
}

/*buscarRestaurant() {
  this.restaurants = this.restaurants.filter((restaurant) => restaurant.name==this.searchTerm.trim())
}*/


handleInput(event: Event) {
  const target = event.target as HTMLIonSearchbarElement;
  this.searchQuery = target.value?.toLowerCase() || '';
  this.results = this.restaurants.filter((d) => d.name.toLowerCase().includes(this.searchQuery));


}


  onToggleChange(event: CustomEvent): void {
    this.themeService.setDarkMode(Boolean(event.detail.checked));
  }


  onlyOpen(){
    this.restaurants = this.restaurants.filter( (r)=> r.isOpen === true );
    console.log(this.restaurants)
  }

  viewRestaurant(restaurantId: number): void {
    this.router.navigate(['/restaurant', restaurantId], {
    });
  }

}
