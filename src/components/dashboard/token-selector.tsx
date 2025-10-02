"use client";

import * as React from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Token } from "@/lib/data";

interface TokenSelectorProps {
    tokens: Token[];
    selectedTokenAddress: string;
    setSelectedTokenAddress: (address: string) => void;
}

export function TokenSelector({ tokens, selectedTokenAddress, setSelectedTokenAddress }: TokenSelectorProps) {
  return (
    <Select value={selectedTokenAddress} onValueChange={setSelectedTokenAddress}>
      <SelectTrigger className="w-[180px] font-semibold">
        <SelectValue placeholder="Select a token" />
      </SelectTrigger>
      <SelectContent>
        {tokens.map(token => (
            <SelectItem key={token.address} value={token.address}>
                {token.name}
            </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
