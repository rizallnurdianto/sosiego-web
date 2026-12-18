import { itemImage, priceK, type MenuItem } from '../../data/menu'

type Props = { item: MenuItem; dual: boolean; onOpen: (item: MenuItem) => void }

/** One line of the menu. Tapping it opens the photo of the item. */
export function MenuRow({ item, dual, onOpen }: Props) {
  return (
    <button type="button" className={`mn-row ${dual ? 'dual' : ''}`} onClick={() => onOpen(item)} aria-haspopup="dialog">
      <span className="mn-name">
        <img className="mn-thumb" src={itemImage(item.name, true)} alt="" width={46} height={46} loading="lazy" />
        {item.name}
      </span>
      {dual && <span className="mn-price">{priceK(item.hot)}</span>}
      <span className="mn-price">{priceK(dual ? item.cold : item.price)}</span>
    </button>
  )
}
