import { useClickOutside } from '../use-click-outside';
import { fireEvent, render } from '@/tests/test-utils';
import { describe, expect, it, vi } from 'vitest';

type Props = {
  onOutside: (event: MouseEvent | TouchEvent) => void;
};

function TestComponent({ onOutside }: Props) {
  const ref = useClickOutside<HTMLDivElement>(onOutside);

  return (
    <div>
      <div data-testid="inside" ref={ref}>
        inside
      </div>
      <div data-testid="outside">outside</div>
    </div>
  );
}

describe('useClickOutside', () => {
  it('ignores clicks inside the element and triggers for outside clicks', () => {
    const onOutside = vi.fn();
    const { getByTestId } = render(<TestComponent onOutside={onOutside} />);

    const inside = getByTestId('inside');
    const outside = getByTestId('outside');

    fireEvent.mouseDown(inside);
    expect(onOutside).not.toHaveBeenCalled();

    fireEvent.mouseDown(outside);
    expect(onOutside).toHaveBeenCalledTimes(1);
  });
});
