import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { GameCard } from './game-card';
import { Game } from '../../game';

describe('GameCard', () => {
  let component: GameCard;
  let fixture: ComponentFixture<GameCard>;

  const testGame: Game = {
    id: 1,
    title: 'Testovacia hra',
    description: 'Popis testovacej hry.',
    genre: 'RPG',
    releaseYear: 2020,
    developer: 'Test Studio',
    platforms: ['PC'],
    rating: 4.5,
    image: 'images/games/test.svg',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GameCard],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(GameCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('game', testGame);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
