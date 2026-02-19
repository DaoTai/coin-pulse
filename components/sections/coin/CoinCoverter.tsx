"use client";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/utils";
import { ArrowDownUp } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
interface Props {
  symbol: string;
  icon: string;
  priceList: Record<string, number>;
}

const CoinCoverter = ({ icon, priceList, symbol }: Props) => {
  const [currency, setCurrency] = useState("usd");
  const [amount, setAmount] = useState("100");
  const convertedPrice = (parseFloat(amount) || 0) * priceList[currency];

  return (
    <div id="converter" className="space-y-4">
      <h4 className="text-xl font-medium">{symbol.toUpperCase()} Converter</h4>
      <div className="p-4 bg-neutral-700 rounded-md">
        <div className="flex items-center py-1 bg-neutral-800 pr-6 text-white rounded-md space-x-4">
          <Input
            className=""
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <div className="flex items-center gap-2">
            <Image src={icon} alt={symbol} width={24} height={24} />
            <p>{symbol.toUpperCase()}</p>
          </div>
        </div>

        <div className="flex my-4 size-12 items-center mx-auto justify-center bg-purple-500/30 rounded-full">
          <ArrowDownUp size={28} className="mx-auto text-purple-500" />
        </div>

        <div className="flex items-center py-3 pl-4 bg-neutral-800 pr-6 text-white rounded-md space-x-4">
          <p>{formatCurrency(convertedPrice)}</p>
          <div className="ml-auto">
            <Select
              value={currency}
              onValueChange={(value) => setCurrency(value)}
            >
              <SelectTrigger className=" border-white/10" value={currency}>
                <SelectValue placeholder="Select" className="text-white">
                  {currency.toUpperCase()}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {Object.keys(priceList).map((key) => (
                  <SelectItem key={key} value={key}>
                    {key.toUpperCase()}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoinCoverter;
