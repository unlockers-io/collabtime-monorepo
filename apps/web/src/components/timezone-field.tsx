"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@repo/ui/components/combobox";
import { Field, FieldLabel } from "@repo/ui/components/field";
import { InputGroupAddon } from "@repo/ui/components/input-group";
import { FormFieldError } from "@repo/ui/compositions/form-field-error";
import { useState } from "react";

import { isCommonTimezone } from "@/lib/timezones";
import type { CommonTimezone } from "@/lib/timezones";

import { getTimezoneOption, matchesTimezoneQuery, TIMEZONE_ITEMS } from "./timezone-field-options";

type TimezoneFieldProps = {
  errors: Array<unknown>;
  id: string;
  isInvalid: boolean;
  onBlur: () => void;
  onChange: (timezone: CommonTimezone) => void;
  value: string;
};

const EDIT_KEYS: ReadonlySet<string> = new Set(["Backspace", "Delete"]);

const getLabel = (timezone: CommonTimezone) => getTimezoneOption(timezone).label;

const TimezoneField = ({ errors, id, isInvalid, onBlur, onChange, value }: TimezoneFieldProps) => {
  const errorId = `${id}-error`;
  const selected = isCommonTimezone(value) ? value : null;
  const selectedLabel = selected === null ? null : getLabel(selected);
  // Controlled so leaving the field shows the chosen zone again, not a half-typed search.
  const [inputValue, setInputValue] = useState(selectedLabel ?? "");

  return (
    <Field data-invalid={isInvalid || undefined}>
      <FieldLabel htmlFor={id}>Timezone</FieldLabel>
      <Combobox
        autoHighlight
        filter={matchesTimezoneQuery}
        inputValue={inputValue}
        items={TIMEZONE_ITEMS}
        itemToStringLabel={getLabel}
        onInputValueChange={setInputValue}
        onValueChange={(next) => {
          // Clearing the text is a search in progress, not a choice: keep the last timezone.
          if (next === null) {
            return;
          }

          onChange(next);
          setInputValue(getLabel(next));
          onBlur();
        }}
        value={selected}
      >
        <ComboboxInput
          aria-describedby={isInvalid ? errorId : undefined}
          aria-invalid={isInvalid}
          className="w-full"
          id={id}
          onBlur={() => {
            setInputValue(selectedLabel ?? "");
            onBlur();
          }}
          onFocus={(event) => {
            event.currentTarget.select();
          }}
          onKeyDown={(event) => {
            // Typing over the chosen timezone starts a new search instead of appending to it.
            const input = event.currentTarget;
            const edits = event.key.length === 1 || EDIT_KEYS.has(event.key);
            const modified = event.metaKey || event.ctrlKey || event.altKey;

            if (edits && !modified && selectedLabel !== null && input.value === selectedLabel) {
              input.select();
            }
          }}
          placeholder="Search a city or UTC offset"
          showTrigger={false}
        >
          <InputGroupAddon align="inline-end">
            <ComboboxTrigger aria-label="Show timezones" tabIndex={-1} />
          </InputGroupAddon>
        </ComboboxInput>

        <ComboboxContent>
          <ComboboxEmpty>No timezone matches. Try a city or an offset like UTC+5:30.</ComboboxEmpty>
          <ComboboxList>
            {(timezone: CommonTimezone) => {
              const option = getTimezoneOption(timezone);

              return (
                <ComboboxItem key={timezone} value={timezone}>
                  <span className="min-w-0 flex-1 truncate">{option.city}</span>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {option.offset}
                  </span>
                </ComboboxItem>
              );
            }}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      {isInvalid && <FormFieldError errors={errors} id={errorId} />}
    </Field>
  );
};

export { TimezoneField };
