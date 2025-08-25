import React from 'react'
import './Ex03.css'
const buttonStyle: string[] = ["Primary", "Secondary", "Success", "Warning", "Danger", "Info", "Light", "Dark"]
const Button: React.FC<{variant: string}> = ({variant, children}) => <button className={`btn btn-${variant.toLowerCase()}`}>{children}</button>

export default function Ex03() {
    return (
        <div className="button-group">
            {buttonStyle.map((style) => <Button key={style} variant={style}>{style}</Button>)}
            <a href="#">Link</a>
        </div>
    )
}
