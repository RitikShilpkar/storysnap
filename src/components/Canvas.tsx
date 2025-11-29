import { useRef, useEffect, useState } from 'react';
import type { StoryElement } from '../lib/types';

interface CanvasProps {
  background: { type: 'gradient' | 'image' | 'pattern'; data: string };
  elements: StoryElement[];
  selectedElementId: string | null;
  onElementClick: (id: string) => void;
  onElementMove: (id: string, position: { x: number; y: number }) => void;
  onElementUpdate: (id: string, content: string) => void;
  onElementEdit?: (id: string) => void;
  canvasRef: React.RefObject<HTMLDivElement>;
}

export const Canvas = ({
  background,
  elements,
  selectedElementId,
  onElementClick,
  onElementMove,
  onElementUpdate,
  onElementEdit,
  canvasRef,
}: CanvasProps) => {
  const elementRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartPos = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const handleMouseDown = (e: MouseEvent, elementId: string) => {
      if (editingId === elementId) return;

      const element = elementRefs.current[elementId];
      if (!element) return;

      const elementData = elements.find((el) => el.id === elementId);
      if (elementData?.type === 'text' && editingId === elementId) return;

      const startX = e.clientX - element.offsetLeft;
      const startY = e.clientY - element.offsetTop;
      dragStartPos.current = { x: e.clientX, y: e.clientY };
      setIsDragging(false);

      const handleMouseMove = (e: MouseEvent) => {
        if (!dragStartPos.current) return;
        
        const deltaX = Math.abs(e.clientX - dragStartPos.current.x);
        const deltaY = Math.abs(e.clientY - dragStartPos.current.y);
        
        if (deltaX > 5 || deltaY > 5) {
          setIsDragging(true);
        }

        if (isDragging || deltaX > 5 || deltaY > 5) {
          const canvas = canvasRef.current;
          if (!canvas) return;

          const rect = canvas.getBoundingClientRect();
          const x = e.clientX - rect.left - startX;
          const y = e.clientY - rect.top - startY;

          onElementMove(elementId, {
            x: Math.max(0, Math.min(x, canvas.offsetWidth - (element.offsetWidth || 0))),
            y: Math.max(0, Math.min(y, canvas.offsetHeight - (element.offsetHeight || 0))),
          });
        }
      };

      const handleMouseUp = () => {
        if (!isDragging && dragStartPos.current) {
          const elementData = elements.find((el) => el.id === elementId);
          if (elementData?.type === 'text' && onElementEdit) {
            onElementEdit(elementId);
          } else {
            onElementClick(elementId);
          }
        }
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
        setIsDragging(false);
        dragStartPos.current = null;
      };

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    };

    // Touch handlers for mobile
    const handleTouchStart = (e: TouchEvent, elementId: string) => {
      if (editingId === elementId) return;

      const element = elementRefs.current[elementId];
      if (!element) return;

      const touch = e.touches[0];
      const startX = touch.clientX - element.offsetLeft;
      const startY = touch.clientY - element.offsetTop;
      dragStartPos.current = { x: touch.clientX, y: touch.clientY };
      setIsDragging(false);

      const handleTouchMove = (e: TouchEvent) => {
        if (!dragStartPos.current) return;
        const touch = e.touches[0];
        
        const deltaX = Math.abs(touch.clientX - dragStartPos.current.x);
        const deltaY = Math.abs(touch.clientY - dragStartPos.current.y);
        
        if (deltaX > 5 || deltaY > 5) {
          setIsDragging(true);
        }

        if (isDragging || deltaX > 5 || deltaY > 5) {
          const canvas = canvasRef.current;
          if (!canvas) return;

          const rect = canvas.getBoundingClientRect();
          const x = touch.clientX - rect.left - startX;
          const y = touch.clientY - rect.top - startY;

          onElementMove(elementId, {
            x: Math.max(0, Math.min(x, canvas.offsetWidth - (element.offsetWidth || 0))),
            y: Math.max(0, Math.min(y, canvas.offsetHeight - (element.offsetHeight || 0))),
          });
        }
      };

      const handleTouchEnd = () => {
        if (!isDragging && dragStartPos.current) {
          const elementData = elements.find((el) => el.id === elementId);
          if (elementData?.type === 'text' && onElementEdit) {
            onElementEdit(elementId);
          } else {
            onElementClick(elementId);
          }
        }
        document.removeEventListener('touchmove', handleTouchMove);
        document.removeEventListener('touchend', handleTouchEnd);
        setIsDragging(false);
        dragStartPos.current = null;
      };

      document.addEventListener('touchmove', handleTouchMove);
      document.addEventListener('touchend', handleTouchEnd);
    };

    elements.forEach((el) => {
      const element = elementRefs.current[el.id];
      if (element) {
        const mouseHandler = (e: MouseEvent) => {
          if (editingId && editingId === el.id) return;
          handleMouseDown(e, el.id);
        };
        const touchHandler = (e: TouchEvent) => {
          if (editingId && editingId === el.id) return;
          handleTouchStart(e, el.id);
        };
        element.addEventListener('mousedown', mouseHandler);
        element.addEventListener('touchstart', touchHandler);

        (element as any)._mouseHandler = mouseHandler;
        (element as any)._touchHandler = touchHandler;
      }
    });

    return () => {
      elements.forEach((el) => {
        const element = elementRefs.current[el.id];
        if (element) {
          if ((element as any)._mouseHandler) {
            element.removeEventListener('mousedown', (element as any)._mouseHandler);
          }
          if ((element as any)._touchHandler) {
            element.removeEventListener('touchstart', (element as any)._touchHandler);
          }
        }
      });
    };
  }, [elements, onElementMove, canvasRef, editingId, isDragging, onElementClick, onElementEdit]);

  const backgroundStyle =
    background.type === 'gradient' || background.type === 'pattern'
      ? { background: background.data }
      : {
          backgroundImage: `url(${background.data})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        };

  return (
    <div className="flex items-center justify-center p-2 sm:p-4 bg-gray-100">
      <div
        ref={canvasRef}
        className="relative bg-white shadow-2xl"
        style={{
          width: '100%',
          maxWidth: '375px',
          aspectRatio: '9/16',
          ...backgroundStyle,
        }}
      >
        {elements
          .sort((a, b) => (a.zIndex || 0) - (b.zIndex || 0))
          .map((element) => (
            <div
              key={element.id}
              ref={(el) => {
                elementRefs.current[element.id] = el;
              }}
              className={`absolute ${
                element.type === 'text' && editingId === element.id
                  ? 'cursor-text'
                  : 'cursor-move'
              } ${selectedElementId === element.id ? 'ring-2 ring-primary-500 ring-offset-2' : ''}`}
              style={{
                left: `${element.position.x}px`,
                top: `${element.position.y}px`,
                ...(element.type === 'text' && {
                  fontSize: `${element.style?.fontSize || 24}px`,
                  fontFamily: element.style?.fontFamily || 'Inter',
                  color: element.style?.color || '#000000',
                  fontWeight: element.style?.fontWeight || 'normal',
                  fontStyle: element.style?.fontStyle || 'normal',
                  textDecoration: element.style?.textDecoration || 'none',
                  textAlign: element.style?.textAlign || 'left',
                  textShadow: element.style?.textShadow || 'none',
                  minWidth: '50px',
                  maxWidth: '300px',
                  wordWrap: 'break-word',
                }),
                ...(element.type === 'emoji' && {
                  fontSize: `${(element.style?.fontSize || 48) * (element.style?.scale || 1)}px`,
                }),
                zIndex: element.zIndex || 0,
              }}
            >
              {element.type === 'text' ? (
                <div className="outline-none select-none pointer-events-none">
                  {element.content || 'Tap to edit'}
                </div>
              ) : (
                <span>{element.content}</span>
              )}
            </div>
          ))}
      </div>
    </div>
  );
};
