import { Icon } from './Icon'
import { priceK, itemImage, type MenuItem } from '../data/menu'

/** Photo pop-up for a single menu item. Closes with the button, Escape, or a click outside. */
export function ItemPreview({ item, onClose }: { item: MenuItem; onClose: () => void }) {
  const price =
    item.price !== undefined
      ? priceK(item.price)
      : [item.hot !== undefined && `Hot ${priceK(item.hot)}`, item.cold !== undefined && `Cold ${priceK(item.cold)}`]
          .filter(Boolean)
          .join('  ·  ')
  return (
    <dialog
      className="mn-preview"
      ref={(el) => {
        if (el && !el.open) el.showModal()
      }}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close()
      }}
    >
      <img src={itemImage(item.name)} alt={item.name} />
      <div className="mn-preview-info">
        <strong>{item.name}</strong>
        <span>{price}</span>
      </div>
      <form method="dialog">
        <button aria-label="Close">
          <Icon name="x" size={18} />
        </button>
      </form>
    </dialog>
  )
}
