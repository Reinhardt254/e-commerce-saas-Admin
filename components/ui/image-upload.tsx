"use client"

import { useEffect, useState } from "react";
import { Button } from "./button";
import { ImagePlus, Trash } from "lucide-react";
import {CldUploadWidget} from "next-cloudinary"
import Image from "next/image";

interface ImageUploadProps {
    disabled?: boolean;
    onChange: (value: string) => void;
    onRemove: (value: string) => void;
    value: string[];
}

const ImageUpload: React.FC<ImageUploadProps> = ({
    disabled, onChange,onRemove, value
}) => {

    const [isMounted, setIsMounted] = useState(false);

    useEffect(()=>{
        setIsMounted(true);
    }, [])

    const onUpload = (result: {
        info?: string | { secure_url?: string };
    }) => {
        if (result.info && typeof result.info !== "string" && result.info.secure_url) {
            onChange(result.info.secure_url);
        }
    };

    if (!isMounted){
        return null;
    }

    return(
        <div>
            <div className="flex items-center gap-4 mb-4">
                {value.map((url)=>(
                    <div 
                    key={url} 
                    className="relative w-[200px] h-[200px] rounded-md overflow-hiddden"
                    >
                        <div className="absolute z-10 top-2 right-2">
                            <Button
                              type="button"
                              onClick={()=> onRemove(url)}
                              variant = "destructive"
                              size = "icon"
                            >
                                <Trash className="w-4 h-4"/>
                            </Button>
                        </div>
                        <Image 
                          fill
                          className="object-cover"
                          alt="Image"
                          src={url}
                        />
                    </div>
                ))}
            </div>
            <CldUploadWidget onSuccess={onUpload} uploadPreset="p5uzglmw">
                {({open}) => {
                    const onClick = () => {
                        open()
                    }
                    return (
                       <Button
                         type="button"
                         disabled={disabled}
                         variant="secondary"
                         onClick={onClick}
                       >
                        <ImagePlus className="w-4 h-4 mr-2"/>
                         Upload an Image
                       </Button> 
                    )
                }}
            </CldUploadWidget>
        </div>
    )
}


export default ImageUpload;

