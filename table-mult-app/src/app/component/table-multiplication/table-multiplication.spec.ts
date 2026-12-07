import { TestBed } from '@angular/core/testing';
import { TableMultiplication } from './table-multiplication';

describe('TableMultiplication', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableMultiplication],
    }).compileComponents();
  });

  it('should render the requested multiplication table', async () => {
    const fixture = TestBed.createComponent(TableMultiplication);
    fixture.componentRef.setInput('n', 7);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Table de : 7');
    expect(compiled.textContent).toContain('7 x 10 = 70');
    expect(compiled.querySelectorAll('.list-group-item')).toHaveLength(10);
  });
});
