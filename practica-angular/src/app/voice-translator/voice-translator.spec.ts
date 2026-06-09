import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VoiceTranslator } from './voice-translator';

describe('VoiceTranslator', () => {
  let component: VoiceTranslator;
  let fixture: ComponentFixture<VoiceTranslator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VoiceTranslator],
    }).compileComponents();

    fixture = TestBed.createComponent(VoiceTranslator);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
